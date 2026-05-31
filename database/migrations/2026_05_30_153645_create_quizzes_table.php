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
        Schema::create('quizzes', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->enum('type', ['quiz', 'exam']); // Pembeda kuis harian atau ujian formal (UTS/UAS)
            $table->integer('duration_minutes'); // Durasi pengerjaan, misal: 90 menit
            $table->dateTime('open_time')->nullable(); // Jadwal ujian dibuka
            $table->dateTime('close_time')->nullable(); // Jadwal ujian ditutup
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('quizzes');
    }
};
