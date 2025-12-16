<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SaleItem extends Model
{
    public $timestamps = false; // ← add this

    protected $table = 'sale_items';


    protected $fillable = [
        'sale_id',
        'medicine_id',
        'quantity',
        'price_at_sale',
    ];

    protected $casts = [
        'price_at_sale' => 'decimal:2',
    ];

    public function sale()
    {
        return $this->belongsTo(Sale::class);
    }

    public function medicine()
    {
        return $this->belongsTo(Medicine::class);
    }
}