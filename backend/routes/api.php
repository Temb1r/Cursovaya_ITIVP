<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\API\AuthController;
use App\Http\Controllers\API\EmployeeController;
use App\Http\Controllers\API\ClientController;
use App\Http\Controllers\API\MedicineController;
use App\Http\Controllers\API\SupplierController;
use App\Http\Controllers\API\StockController;
use App\Http\Controllers\API\SaleController;
use App\Http\Controllers\API\PrescriptionController;
use App\Http\Controllers\API\PromotionController;
use App\Http\Controllers\API\ReportController;
use Illuminate\Support\Facades\Auth;
use Illuminate\Http\Request;

Route::get('/debug/auth', function () {
    if (Auth::check()) {
        return response()->json([
            'logged_in' => true,
            'user' => Auth::user(),
            'guards' => [
                'web' => Auth::guard('web')->check(),
                'sanctum' => Auth::guard('sanctum')->check(),
            ],
            'session_id' => session()->getId(),
        ]);
    }
    return response()->json(['logged_in' => false, 'message' => 'Not authenticated']);
});

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    $user = $request->user(); 
   \Log::info('User ID:', ['id' => $user?->id]);
    \Log::info('Roles count:', ['count' => $user?->roles()->count()]);

    $user->load('roles');
    \Log::info('Roles after load:', $user->roles->toArray());

    return response()->json([
        'id' => $user->id,
        'first_name' => $user->first_name,
        'last_name' => $user->last_name,
        'email' => $user->email,
        'roles' => $user->roles->pluck('name')->toArray(), 
    ]);
});

Route::post('/login', [AuthController::class, 'login']);
Route::post('/logout', function () {
    auth('sanctum')->user()?->tokens()->delete();
    auth('sanctum')->logout();
    return response()->json(null, 204);
});

Route::prefix('v1')->middleware('auth:sanctum')->group(function () {

    Route::middleware([\App\Http\Middleware\RoleMiddleware::class . ':admin,manager'])->group(function () {
        Route::get('/reports/sales', [ReportController::class, 'sales']);
        Route::get('/reports/top-medicines', [ReportController::class, 'topMedicines']);
        Route::get('/reports/expiring-stock', [ReportController::class, 'expiringStock']);
    });

    Route::middleware(\App\Http\Middleware\RoleMiddleware::class . ':admin')->group(function () {
        Route::apiResource('employees', EmployeeController::class);
    });

    Route::middleware([\App\Http\Middleware\RoleMiddleware::class . ':admin,manager'])->group(function () {
        Route::apiResource('medicines', MedicineController::class);
        Route::apiResource('suppliers', SupplierController::class);
        Route::apiResource('stock', StockController::class);
        Route::apiResource('promotions', PromotionController::class);
    });

    Route::middleware([\App\Http\Middleware\RoleMiddleware::class . ':admin,pharmacist'])->group(function () {
        Route::apiResource('prescriptions', PrescriptionController::class);
    });

    Route::middleware([\App\Http\Middleware\RoleMiddleware::class . ':admin,cashier'])->group(function () {
        Route::apiResource('sales', SaleController::class);
        Route::apiResource('clients', ClientController::class);
    });

});