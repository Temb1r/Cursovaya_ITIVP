<?php
namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Sale;
use App\Models\SaleItem;
use App\Models\Stock;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class SaleController extends Controller
{
    public function index() { return Sale::with('cashier', 'client', 'items.medicine')->get(); }
    public function show(Sale $sale) { return $sale->load('cashier', 'client', 'items.medicine'); }

    public function store(Request $request)
    {
        $request->validate([
            'cashier_id' => 'required|exists:employees,id',
            'client_id' => 'nullable|exists:clients,id',
            'items' => 'required|array|min:1',
            'items.*.medicine_id' => 'required|exists:medicines,id',
            'items.*.quantity' => 'required|integer|min:1',
        ]);

        return DB::transaction(function () use ($request) {
            $total = 0;
            $items = [];

            foreach ($request->items as $itemData) {
                $medicine = \App\Models\Medicine::findOrFail($itemData['medicine_id']);
                $quantity = $itemData['quantity'];
                $price = $medicine->base_price;

                // Проверка остатков
                $stock = Stock::where('medicine_id', $medicine->id)->orderBy('expiry_date')->first();
                if (!$stock || $stock->quantity < $quantity) {
                    throw new \Exception("Недостаточно товара: {$medicine->name}");
                }

                // Списание со склада
                $stock->quantity -= $quantity;
                $stock->save();

                $total += $price * $quantity;
                $items[] = [
                    'medicine_id' => $medicine->id,
                    'quantity' => $quantity,
                    'price_at_sale' => $price,
                ];
            }

            $sale = Sale::create([
                'cashier_id' => $request->cashier_id,
                'client_id' => $request->client_id,
                'total_amount' => $total,
            ]);

            foreach ($items as $item) {
                $sale->items()->create($item);
            }

            return response()->json($sale->load('cashier', 'client', 'items.medicine'), 201);
        });
    }

    // Обновление и удаление — по желанию (обычно продажи не редактируют)
    public function destroy(Sale $sale)
    {
        // Возврат на склад — сложная логика, опустим для курсовой
        return response()->json(['error' => 'Удаление продажи запрещено'], 403);
    }
}