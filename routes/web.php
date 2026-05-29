<?php

use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');

    // Super Admin Dashboard
    Route::middleware(['role:superadmin'])->group(function () {
        Route::inertia('superadmin/dashboard', 'dashboard')->name('superadmin.dashboard');
    });

    // Admin Dashboard
    Route::middleware(['role:admin'])->group(function () {
        Route::inertia('admin/dashboard', 'dashboard')->name('admin.dashboard');
    });

    // Teacher Dashboard
    Route::middleware(['role:teacher'])->group(function () {
        Route::inertia('teacher/dashboard', 'dashboard')->name('teacher.dashboard');
    });
});

require __DIR__.'/settings.php';
