<?php
namespace App\Models;

use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Laravel\Sanctum\HasApiTokens; // ← должен быть доступен после установки

class Employee extends Authenticatable
{
    use HasApiTokens, HasFactory;

    protected $fillable = [
        'username',
        'password',
        'first_name',
        'last_name',
        'email',
        'phone',
        'address',
    ];

    protected $hidden = ['password'];

    
public function roles()
{
    return $this->belongsToMany(Role::class, 'user_roles');
}

    // Пример удобных методов
    public function hasRole(string $roleName): bool
    {
        return $this->roles()->where('name', $roleName)->exists();
}   

    public function prescriptions()
    {
        return $this->hasMany(Prescription::class, 'pharmacist_id');
    }

    public function sales()
    {
        return $this->hasMany(Sale::class, 'cashier_id');
    }
}