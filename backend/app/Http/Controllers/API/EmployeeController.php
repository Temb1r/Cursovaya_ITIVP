<?php
namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Employee;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class EmployeeController extends Controller
{
    public function index() { return Employee::with('roles')->get(); }
    public function show(Employee $employee) { return $employee->load('roles'); }

    public function store(Request $request)
    {
        $data = $request->validate([
            'username' => 'required|unique:employees',
            'password' => 'required|min:6',
            'first_name' => 'required',
            'last_name' => 'required',
            'email' => 'nullable|email',
            'phone' => 'nullable',
            'address' => 'nullable',
        ]);

        $data['password'] = Hash::make($data['password']);
        $employee = Employee::create($data);

        if ($request->has('roles')) {
            $employee->roles()->attach($request->roles);
        }

        return response()->json($employee->load('roles'), 201);
    }

    public function update(Request $request, Employee $employee)
    {
        $data = $request->validate([
            'username' => 'sometimes|unique:employees,username,' . $employee->id,
            'password' => 'sometimes|min:6',
            'first_name' => 'sometimes',
            'last_name' => 'sometimes',
            'email' => 'nullable|email',
            'phone' => 'nullable',
            'address' => 'nullable',
        ]);

        if (!empty($data['password'])) {
            $data['password'] = Hash::make($data['password']);
        } else {
            unset($data['password']);
        }

        $employee->update($data);

        if ($request->has('roles')) {
            $employee->roles()->sync($request->roles);
        }

        return response()->json($employee->load('roles'));
    }

    public function destroy(Employee $employee)
    {
        $employee->delete();
        return response()->json(null, 204);
    }
}