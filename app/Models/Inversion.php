<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Inversion extends Model
{
    protected $table = 'inversiones';
    
    protected $fillable = ['ingreso_id', 'nombre', 'costo', 'beneficio'];

    public function ingreso(): BelongsTo
    {
        return $this->belongsTo(Ingreso::class, 'ingreso_id');
    }
}
