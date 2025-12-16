<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Client extends Model
{
    protected $fillable = [
        'first_name',
        'last_name',
        'phone',
        'email',
        'address',
        'birth_date',
        'gender',
    ];

    protected $casts = [
        'birth_date' => 'date',
    ];

    public function prescriptions()
    {
        return $this->hasMany(Prescription::class);
    }

    public function sales()
    {
        return $this->hasMany(Sale::class);
    }
}