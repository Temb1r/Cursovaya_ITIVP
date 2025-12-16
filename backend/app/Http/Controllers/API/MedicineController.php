<?php
namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Medicine;
use Illuminate\Http\Request;

class MedicineController extends Controller
{
    public function index() { return Medicine::all(); }
    public function show(Medicine $medicine) { return $medicine; }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required',
            'inn' => 'required',
            'manufacturer' => 'nullable',
            'category' => 'nullable',
            'description' => 'nullable',
            'base_price' => 'required|numeric|min:0',
        ]);

        $medicine = Medicine::create($data);
        return response()->json($medicine, 201);
    }

    public function update(Request $request, Medicine $medicine)
    {
        $data = $request->validate([
            'name' => 'sometimes',
            'inn' => 'sometimes',
            'manufacturer' => 'nullable',
            'category' => 'nullable',
            'description' => 'nullable',
            'base_price' => 'sometimes|numeric|min:0',
        ]);

        $medicine->update($data);
        return response()->json($medicine);
    }

    public function destroy(Medicine $medicine)
    {
        if ($medicine->saleItems()->exists() || $medicine->prescriptionItems()->exists()) {
            return response()->json(['error' => 'Нельзя удалить: лекарство используется в продажах или рецептах'], 400);
        }
        $medicine->delete();
        return response()->json(null, 204);
    }
}