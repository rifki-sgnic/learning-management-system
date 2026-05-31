<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;

#[Fillable(['name', 'code'])]
class Subject extends Model
{
    use HasFactory;

    public function classrooms(): BelongsToMany
    {
        return $this->belongsToMany(Classroom::class, 'subject_classrooms');
    }
}
