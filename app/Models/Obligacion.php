<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Obligacion extends Model
{
    protected $table = 'obligaciones';
    
    protected $fillable = ['ingreso_id', 'nombre', 'costo'];

    public function ingreso(): BelongsTo
    {
        return $this->belongsTo(Ingreso::class, 'ingreso_id');
    }
}
