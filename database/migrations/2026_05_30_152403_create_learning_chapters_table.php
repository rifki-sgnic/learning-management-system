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
        Schema::create('learning_chapters', function (Blueprint $table) {
            $table->id();
            $table->foreignId('subject_classroom_id')->constrained('subject_classrooms')->cascadeOnDelete();
            $table->string('title'); // e.g., "Chapter 1: Aljabar Dasar", "Special: Midterm Exam"
            $table->text('description')->nullable();
            $table->integer('order_position')->default(0); // Urutan bab (1, 2, 3, dst)
            $table->boolean('is_published')->default(false);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('learning_chapters');
    }
};
