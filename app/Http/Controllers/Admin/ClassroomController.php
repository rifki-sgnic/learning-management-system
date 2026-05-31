<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AcademicYear;
use App\Models\ClassName;
use App\Models\Classroom;
use App\Models\Teacher;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ClassroomController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Inertia::render('admin/classrooms/index', [
            'classrooms' => Classroom::with(['className', 'academicYear', 'homeroomTeacher.user'])->latest()->get(),
            'classNames' => ClassName::all(),
            'academicYears' => AcademicYear::all(),
            'teachers' => Teacher::with('user')->get(),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'class_name_id' => 'required|exists:class_names,id',
            'academic_year_id' => 'required|exists:academic_years,id',
            'homeroom_teacher_id' => 'required|exists:teachers,id',
            'grade' => 'required|integer|min:1|max:12',
        ]);

        Classroom::create($validated);

        return back()->with('success', 'Classroom created successfully.');
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Classroom $classroom)
    {
        $validated = $request->validate([
            'class_name_id' => 'required|exists:class_names,id',
            'academic_year_id' => 'required|exists:academic_years,id',
            'homeroom_teacher_id' => 'required|exists:teachers,id',
            'grade' => 'required|integer|min:1|max:12',
        ]);

        $classroom->update($validated);

        return back()->with('success', 'Classroom updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Classroom $classroom)
    {
        $classroom->delete();

        return back()->with('success', 'Classroom deleted successfully.');
    }
}
