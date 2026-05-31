<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\MorphMany;

#[Fillable(['title', 'instructions', 'due_date', 'max_points'])]
class Assignment extends Model
{
    public function chapterItems(): MorphMany
    {
        return $this->morphMany(ChapterItem::class, 'item');
    }
}
