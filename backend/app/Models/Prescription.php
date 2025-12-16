<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Prescription extends Model
{
    public $timestamps = false;
    protected $table = 'prescriptions';

    protected $fillable = [
        'client_id',
        'pharmacist_id',
        'issued_date',
        'notes',
    ];

    protected $casts = [
        'issued_date' => 'date',
    ];

    public function client()
    {
        return $this->belongsTo(Client::class);
    }

    public function pharmacist()
    {
        return $this->belongsTo(Employee::class, 'pharmacist_id');
    }

    public function items()
    {
        return $this->hasMany(PrescriptionItem::class);
    }
}