<?php
namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Promotion;
use Illuminate\Http\Request;

class PromotionController extends Controller
{
    public function index() { return Promotion::with('medicine')->get(); }
    public function show(Promotion $promotion) { return $promotion->load('medicine'); }

    public function store(Request $request)
    {
        $data = $request->validate([
            'medicine_id' => 'required|exists:medicines,id',
            'discount_percent' => 'required|numeric|min:0|max:100',
            'description' => 'nullable',
            'start_date' => 'required|date',
            'end_date' => 'required|date|after_or_equal:start_date',
        ]);

        $promotion = Promotion::create($data);
        return response()->json($promotion->load('medicine'), 201);
    }

    public function update(Request $request, Promotion $promotion)
    {
        $data = $request->validate([
            'medicine_id' => 'sometimes|exists:medicines,id',
            'discount_percent' => 'sometimes|numeric|min:0|max:100',
            'description' => 'nullable',
            'start_date' => 'sometimes|date',
            'end_date' => 'sometimes|date|after_or_equal:start_date',
        ]);

        $promotion->update($data);
        return response()->json($promotion->load('medicine'));
    }

    public function destroy(Promotion $promotion)
    {
        $promotion->delete();
        return response()->json(null, 204);
    }
}
