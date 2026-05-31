<?php

use App\Http\Controllers\Admin\AcademicYearController;
use App\Http\Controllers\Admin\ClassNameController;
use App\Http\Controllers\Admin\ClassroomController;
use App\Http\Controllers\Admin\StudentController;
use App\Http\Controllers\Admin\SubjectClassroomController;
use App\Http\Controllers\Admin\SubjectController;
use App\Http\Controllers\Admin\TeacherController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\Teacher\LmsController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');

    // Super Admin Dashboard
    Route::middleware(['role:superadmin'])->group(function () {
        Route::inertia('superadmin/dashboard', 'dashboard')->name('superadmin.dashboard');
    });

    // Admin Dashboard
    Route::middleware(['role:admin,superadmin'])->group(function () {
        Route::inertia('admin/dashboard', 'dashboard')->name('admin.dashboard');

        Route::prefix('admin')->name('admin.')->group(function () {
            Route::resource('academic-years', AcademicYearController::class);
            Route::resource('class-names', ClassNameController::class);
            Route::resource('subjects', SubjectController::class);
            Route::resource('classrooms', ClassroomController::class);
            Route::resource('subject-classrooms', SubjectClassroomController::class);
            Route::resource('users', UserController::class);
            Route::resource('teachers', TeacherController::class);
            Route::resource('students', StudentController::class);
        });
    });

    // Teacher Dashboard
    Route::middleware(['role:teacher'])->group(function () {
        Route::inertia('teacher/dashboard', 'dashboard')->name('teacher.dashboard');

        Route::prefix('teacher/lms')->name('teacher.lms.')->group(function () {
            Route::get('/', [LmsController::class, 'index'])->name('index');
            Route::get('/{subjectClassroom}/builder', [LmsController::class, 'builder'])->name('builder');
            Route::post('/{subjectClassroom}/chapters', [LmsController::class, 'storeChapter'])->name('chapters.store');
            Route::put('/chapters/{chapter}', [LmsController::class, 'updateChapter'])->name('chapters.update');
            Route::delete('/chapters/{chapter}', [LmsController::class, 'destroyChapter'])->name('chapters.destroy');
            Route::post('/chapters/{chapter}/items', [LmsController::class, 'storeItem'])->name('items.store');
            Route::delete('/items/{item}', [LmsController::class, 'destroyItem'])->name('items.destroy');
        });
    });
});

require __DIR__.'/settings.php';
