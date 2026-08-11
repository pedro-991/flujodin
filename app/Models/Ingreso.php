<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Ingreso extends Model
{
    protected $table = 'ingresos';
    
    protected $fillable = ['empleo_id', 'nombre', 'monto'];

    public function empleo(): BelongsTo
    {
        return $this->belongsTo(Empleo::class, 'empleo_id');
    }

    public function obligaciones(): HasMany
    {
        return $this->hasMany(Obligacion::class, 'ingreso_id');
    }

    public function inversiones(): HasMany
    {
        return $this->hasMany(Inversion::class, 'ingreso_id');
    }
}
