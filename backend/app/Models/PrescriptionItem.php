<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PrescriptionItem extends Model
{
    public $timestamps = false;
    protected $fillable = [
        'prescription_id',
        'medicine_id',
        'dosage',
        'quantity',
    ];

    public function prescription()
    {
        return $this->belongsTo(Prescription::class);
    }

    public function medicine()
    {
        return $this->belongsTo(Medicine::class);
    }
}