<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\MorphMany;

#[Fillable(['title', 'open_time', 'close_time', 'duration_minutes', 'type'])]
class Quiz extends Model
{
    public function chapterItems(): MorphMany
    {
        return $this->morphMany(ChapterItem::class, 'item');
    }
}
