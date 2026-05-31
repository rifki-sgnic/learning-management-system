<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('chapter_items', function (Blueprint $table) {
            $table->id();
            $table->foreignId('learning_chapter_id')->constrained()->cascadeOnDelete();
            // Polymorphic fields: item_type (nama model) dan item_id (ID data)
            $table->string('item_type');
            $table->unsignedBigInteger('item_id');

            $table->integer('order_position')->default(0); // Urutan tampilan di dalam bab
            $table->timestamps();

            $table->index(['item_type', 'item_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('chapter_items');
    }
};
