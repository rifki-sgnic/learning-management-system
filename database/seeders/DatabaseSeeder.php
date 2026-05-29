<?php

namespace Database\Seeders;

use App\Models\AcademicYear;
use App\Models\ClassName;
use App\Models\Classroom;
use App\Models\User;
use Hash;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Super Admin
        User::factory()->create([
            'name' => 'Super Admin',
            'email' => 'super@email.com',
            'password' => Hash::make('super0101'),
            'role' => 'superadmin',
        ]);

        // Admin
        User::create([
            'name' => 'Admin',
            'email' => 'admin@email.com',
            'password' => Hash::make('admin0101'),
            'role' => 'admin',
        ]);

        // ==========================================
        // 1. DATA TAHUN AJARAN (ACADEMIC YEARS)
        // ==========================================
        $ay2025 = AcademicYear::create([
            'name' => '2025/2026',
            'semester' => 'Odd',
            'is_active' => false,
        ]);

        $ay2026 = AcademicYear::create([
            'name' => '2026/2027',
            'semester' => 'Odd',
            'is_active' => true, // Tahun ajaran yang aktif sekarang
        ]);

        // ==========================================
        // 2. MASTER STOK NAMA KELAS (CLASS NAMES)
        // ==========================================
        $canopus = ClassName::create(['name' => 'Canopus']);
        $auriga = ClassName::create(['name' => 'Auriga']);
        $aquila = ClassName::create(['name' => 'Aquila']);

        // ==========================================
        // 3. DATA GURU (TEACHERS) - Buat Wali Kelas
        // ==========================================
        $lisaUser = User::create([
            'name' => 'Lisa',
            'email' => 'lisa@email.com',
            'password' => Hash::make('lisa0101'),
            'role' => 'teacher',
        ]);
        $teacherLisa = $lisaUser->teacher()->create([
            'nip' => '20102010', 'degree' => 'M.Kom', 'gender' => 'F',
        ]);

        $freyaUser = User::create([
            'name' => 'Freya',
            'email' => 'freya@email.com',
            'password' => Hash::make('freya0101'),
            'role' => 'teacher',
        ]);
        $teacherFreya = $freyaUser->teacher()->create([
            'nip' => '20152015', 'degree' => 'S.Pd', 'gender' => 'F',
        ]);

        // ==========================================
        // 4. DATA MURID (STUDENTS) - Varka & Nicole
        // ==========================================
        // Siswa 1: Varka
        $varkaUser = User::create([
            'name' => 'Varka Alberich',
            'email' => 'varka@email.com',
            'password' => Hash::make('varka0101'),
            'role' => 'student',
        ]);
        $studentVarka = $varkaUser->student()->create(['nisn' => '0051112223', 'gender' => 'M']);

        // Siswa 2: Nicole
        $nicoleUser = User::create([
            'name' => 'Nicole Demara',
            'email' => 'nicole@email.com',
            'password' => Hash::make('nicole0101'),
            'role' => 'student',
        ]);
        $studentNicole = $nicoleUser->student()->create(['nisn' => '0054445556', 'gender' => 'F']);

        // ==========================================
        // 5. PLOTTING KELAS & SISWA PER TAHUN AJARAN
        // ==========================================

        // --- SKENARIO TAHUN 2025/2026 (Kelas 7) ---
        // Buka kelas aktif: 7 Canopus
        $class7Canopus = Classroom::create([
            'class_name_id' => $canopus->id,
            'academic_year_id' => $ay2025->id,
            'homeroom_teacher_id' => $teacherLisa->id, // Wali kelas Bu Lisa
            'grade' => 7,
        ]);

        // Varka dan Nicole sekelas di 7 Canopus
        $class7Canopus->students()->attach([$studentVarka->id, $studentNicole->id]);

        // --- SKENARIO TAHUN 2026/2027 (Naik Kelas 8 - DIACAK) ---
        // Buka kelas aktif: 8 Auriga
        $class8Auriga = Classroom::create([
            'class_name_id' => $auriga->id,
            'academic_year_id' => $ay2026->id,
            'homeroom_teacher_id' => $teacherLisa->id,
            'grade' => 8,
        ]);

        // Buka kelas aktif: 8 Aquila
        $class8Aquila = Classroom::create([
            'class_name_id' => $aquila->id,
            'academic_year_id' => $ay2026->id,
            'homeroom_teacher_id' => $teacherFreya->id, // Wali kelas Bu Freya
            'grade' => 8,
        ]);

        // Plotting acak sesuai request lu: Varka di 8 Auriga, Nicole di 8 Aquila
        $class8Auriga->students()->attach([$studentVarka->id]);
        $class8Aquila->students()->attach([$studentNicole->id]);
    }
}
