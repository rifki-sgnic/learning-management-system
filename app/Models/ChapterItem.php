<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\MorphTo;

#[Fillable('learning_chapter_id', 'item_type', 'item_id', 'order_position')]
class ChapterItem extends Model
{
    public function item(): MorphTo
    {
        return $this->morphTo();
    }
}
