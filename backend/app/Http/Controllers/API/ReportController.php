<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ReportController extends Controller
{
    public function sales(Request $request)
    {
        $period = $request->get('period', 'day'); // day, week, month
        $date = now();

        switch ($period) {
            case 'week': $date = $date->subDays(7); break;
            case 'month': $date = $date->subDays(30); break;
            default: $date = $date->subDay(); break;
        }

        $sales = DB::table('sales')
            ->join('sale_items', 'sales.id', '=', 'sale_items.sale_id')
            ->join('medicines', 'sale_items.medicine_id', '=', 'medicines.id')
            ->join('clients', 'sales.client_id', '=', 'clients.id')
            ->select(
                'sales.sale_date',
                'clients.first_name as client_name',
                'medicines.name as medicine',
                'sale_items.quantity',
                'sale_items.price_at_sale'
            )
            ->where('sales.sale_date', '>=', $date)
            ->orderBy('sales.sale_date', 'desc')
            ->get();

        return response()->json($sales);
    }

    public function topMedicines()
    {
        $top = DB::table('sale_items')
            ->join('medicines', 'sale_items.medicine_id', '=', 'medicines.id')
            ->select(
                'medicines.name',
                'medicines.inn',
                DB::raw('SUM(sale_items.quantity) as total_sold')
            )
            ->groupBy('medicines.id')
            ->orderByDesc('total_sold')
            ->limit(10)
            ->get();

        return response()->json($top);
    }

    public function expiringStock()
    {
        $expiring = DB::table('stock')
            ->join('medicines', 'stock.medicine_id', '=', 'medicines.id')
            ->join('suppliers', 'stock.supplier_id', '=', 'suppliers.id')
            ->select(
                'medicines.name',
                'stock.batch_number',
                'stock.expiry_date',
                'stock.quantity',
                'suppliers.name as supplier'
            )
            ->whereBetween('stock.expiry_date', [now(), now()->addDays(30)])
            ->orderBy('stock.expiry_date')
            ->get();

        return response()->json($expiring);
    }
}