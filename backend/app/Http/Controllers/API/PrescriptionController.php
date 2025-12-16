<?php
namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Prescription;
use Illuminate\Http\Request;

class PrescriptionController extends Controller
{
    public function index() { return Prescription::with('client', 'pharmacist', 'items.medicine')->get(); }
    public function show(Prescription $prescription) { return $prescription->load('client', 'pharmacist', 'items.medicine'); }

    public function store(Request $request)
    {
        $data = $request->validate([
            'client_id' => 'required|exists:clients,id',
            'pharmacist_id' => 'nullable|exists:employees,id',
            'issued_date' => 'nullable|date',
            'notes' => 'nullable',
            'items' => 'required|array|min:1',
            'items.*.medicine_id' => 'required|exists:medicines,id',
            'items.*.dosage' => 'required|string',
            'items.*.quantity' => 'required|integer|min:1',
        ]);

        $prescription = Prescription::create([
            'client_id' => $data['client_id'],
            'pharmacist_id' => $data['pharmacist_id'],
            'issued_date' => $data['issued_date'] ?? now()->toDateString(),
            'notes' => $data['notes'],
        ]);

        foreach ($data['items'] as $item) {
            $prescription->items()->create([
                'medicine_id' => $item['medicine_id'],
                'dosage' => $item['dosage'],
                'quantity' => $item['quantity'],
            ]);
        }

        return response()->json($prescription->load('client', 'pharmacist', 'items.medicine'), 201);
    }

    public function update(Request $request, Prescription $prescription)
    {
        // Обновляем только метаданные, не состав
        $data = $request->validate([
            'pharmacist_id' => 'nullable|exists:employees,id',
            'notes' => 'nullable',
        ]);

        $prescription->update($data);
        return response()->json($prescription->load('client', 'pharmacist', 'items.medicine'));
    }

    public function destroy(Prescription $prescription)
    {
        $prescription->delete();
        return response()->json(null, 204);
    }
}