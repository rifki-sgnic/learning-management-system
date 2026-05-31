<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\MorphMany;

#[Fillable(['title', 'content', 'video_url', 'file_path'])]
class Material extends Model
{
    public function chapterItems(): MorphMany
    {
        return $this->morphMany(ChapterItem::class, 'item');
    }
}
