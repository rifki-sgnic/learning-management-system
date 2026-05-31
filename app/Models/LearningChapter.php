<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

#[Fillable(['subject_classroom_id', 'title', 'description', 'order_position', 'is_published'])]
class LearningChapter extends Model
{
    protected $casts = [
        'is_published' => 'boolean',
    ];

    public function subjectClassroom(): BelongsTo
    {
        return $this->belongsTo(SubjectClassroom::class, 'subject_classroom_id');
    }

    public function items(): HasMany
    {
        return $this->hasMany(ChapterItem::class)->orderBy('order_position');
    }
}
