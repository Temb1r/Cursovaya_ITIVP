<?php
namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Stock;
use Illuminate\Http\Request;

class StockController extends Controller
{
    public function index() { return Stock::with('medicine', 'supplier')->get(); }
    public function show(Stock $stock) { return $stock->load('medicine', 'supplier'); }

    public function store(Request $request)
    {
        $data = $request->validate([
            'medicine_id' => 'required|exists:medicines,id',
            'supplier_id' => 'nullable|exists:suppliers,id',
            'quantity' => 'required|integer|min:0',
            'expiry_date' => 'nullable|date|after:today',
            'batch_number' => 'nullable|string',
        ]);

        $stock = Stock::create($data);
        return response()->json($stock->load('medicine', 'supplier'), 201);
    }

    public function update(Request $request, Stock $stock)
    {
        $data = $request->validate([
            'medicine_id' => 'sometimes|exists:medicines,id',
            'supplier_id' => 'nullable|exists:suppliers,id',
            'quantity' => 'sometimes|integer|min:0',
            'expiry_date' => 'nullable|date|after:today',
            'batch_number' => 'nullable|string',
        ]);

        $stock->update($data);
        return response()->json($stock->load('medicine', 'supplier'));
    }

    public function destroy(Stock $stock)
    {
        $stock->delete();
        return response()->json(null, 204);
    }
}