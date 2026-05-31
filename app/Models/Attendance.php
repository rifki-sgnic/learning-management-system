<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\MorphMany;

#[Fillable(['title', 'start_time', 'end_time'])]
class Attendance extends Model
{
    public function chapterItems(): MorphMany
    {
        return $this->morphMany(ChapterItem::class, 'item');
    }
}
