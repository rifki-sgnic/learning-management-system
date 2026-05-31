<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Classroom;
use App\Models\Subject;
use App\Models\SubjectClassroom;
use App\Models\Teacher;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SubjectClassroomController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Inertia::render('admin/subject-classrooms/index', [
            'subjectClassrooms' => SubjectClassroom::with(['classroom.className', 'subject', 'teacher.user'])->latest()->get(),
            'classrooms' => Classroom::with('className')->get(),
            'subjects' => Subject::all(),
            'teachers' => Teacher::with('user')->get(),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'classroom_id' => 'required|exists:classrooms,id',
            'subject_id' => 'required|exists:subjects,id',
            'teacher_id' => 'required|exists:teachers,id',
        ]);

        // Ensure unique classroom-subject combination
        $exists = SubjectClassroom::where('classroom_id', $validated['classroom_id'])
            ->where('subject_id', $validated['subject_id'])
            ->exists();

        if ($exists) {
            return back()->withErrors(['subject_id' => 'This subject is already assigned to this classroom.']);
        }

        SubjectClassroom::create($validated);

        return back()->with('success', 'Subject assigned to classroom successfully.');
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, SubjectClassroom $subjectClassroom)
    {
        $validated = $request->validate([
            'classroom_id' => 'required|exists:classrooms,id',
            'subject_id' => 'required|exists:subjects,id',
            'teacher_id' => 'required|exists:teachers,id',
        ]);

        // Ensure unique classroom-subject combination excluding current
        $exists = SubjectClassroom::where('classroom_id', $validated['classroom_id'])
            ->where('subject_id', $validated['subject_id'])
            ->where('id', '!=', $subjectClassroom->id)
            ->exists();

        if ($exists) {
            return back()->withErrors(['subject_id' => 'This subject is already assigned to this classroom.']);
        }

        $subjectClassroom->update($validated);

        return back()->with('success', 'Assignment updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(SubjectClassroom $subjectClassroom)
    {
        $subjectClassroom->delete();

        return back()->with('success', 'Assignment removed successfully.');
    }
}
