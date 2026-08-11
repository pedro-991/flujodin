<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Empleo extends Model
{
    protected $table = 'empleos';
    
    protected $fillable = ['nombre', 'empresa'];

    public function ingresos(): HasMany
    {
        return $this->hasMany(Ingreso::class, 'empleo_id');
    }
}
