<?php

namespace App\Http\Controllers\Teacher;

use App\Http\Controllers\Controller;
use App\Models\Assignment;
use App\Models\Attendance;
use App\Models\ChapterItem;
use App\Models\LearningChapter;
use App\Models\Material;
use App\Models\Quiz;
use App\Models\SubjectClassroom;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;

class LmsController extends Controller
{
    public function index(Request $request)
    {
        $teacherId = $request->user()->teacher->id;

        $subjects = SubjectClassroom::with(['subject', 'classroom.className'])
            ->where('teacher_id', $teacherId)
            ->get();

        return Inertia::render('teacher/lms/index', [
            'subjects' => $subjects,
        ]);
    }

    public function builder(SubjectClassroom $subjectClassroom)
    {
        $subjectClassroom->load([
            'subject',
            'classroom.className',
            'chapters' => fn ($q) => $q->with(['items.item'])->orderBy('order_position'),
        ]);

        return Inertia::render('teacher/lms/builder', [
            'subjectClassroom' => $subjectClassroom,
        ]);
    }

    public function storeChapter(Request $request, SubjectClassroom $subjectClassroom)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'is_published' => 'required|boolean',
        ]);

        $subjectClassroom->chapters()->create([
            'title' => $validated['title'],
            'description' => $validated['description'],
            'is_published' => $validated['is_published'],
            'order_position' => $subjectClassroom->chapters()->count(),
        ]);

        return back()->with('success', 'Chapter created successfully.');
    }

    public function updateChapter(Request $request, LearningChapter $chapter)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'is_published' => 'required|boolean',
        ]);

        $chapter->update($validated);

        return back()->with('success', 'Chapter updated successfully.');
    }

    public function destroyChapter(LearningChapter $chapter)
    {
        $chapter->delete();

        return back()->with('success', 'Chapter deleted successfully.');
    }

    public function storeItem(Request $request, LearningChapter $chapter)
    {
        $validated = $request->validate([
            'type' => 'required|in:material,attendance,assignment,quiz',
            'title' => 'required|string|max:255',
            'content' => 'nullable|string', // For material/assignment
            'date' => 'nullable|date', // For attendance
        ]);

        DB::transaction(function () use ($validated, $chapter) {
            $item = null;
            $itemType = '';

            switch ($validated['type']) {
                case 'material':
                    $item = Material::create([
                        'title' => $validated['title'],
                        'content' => $validated['content'],
                    ]);
                    $itemType = Material::class;
                    break;
                case 'attendance':
                    $item = Attendance::create([
                        'title' => $validated['title'],
                        'date' => $validated['date'] ?? now(),
                    ]);
                    $itemType = Attendance::class;
                    break;
                case 'assignment':
                    $item = Assignment::create([
                        'title' => $validated['title'],
                        'instructions' => $validated['content'],
                    ]);
                    $itemType = Assignment::class;
                    break;
                case 'quiz':
                    $item = Quiz::create([
                        'title' => $validated['title'],
                    ]);
                    $itemType = Quiz::class;
                    break;
            }

            $chapter->items()->create([
                'item_type' => $itemType,
                'item_id' => $item->id,
                'order_position' => $chapter->items()->count(),
            ]);
        });

        return back()->with('success', 'Item added to chapter.');
    }

    public function destroyItem(ChapterItem $item)
    {
        DB::transaction(function () use ($item) {
            // Also delete the linked model (polymorphic)
            $item->item()->delete();
            $item->delete();
        });

        return back()->with('success', 'Item removed successfully.');
    }
}
