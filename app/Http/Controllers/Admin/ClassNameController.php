<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ClassName;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ClassNameController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Inertia::render('admin/class-names/index', [
            'classNames' => ClassName::latest()->get(),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
        ]);

        ClassName::create($validated);

        return back()->with('success', 'Class name created successfully.');
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, ClassName $className)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
        ]);

        $className->update($validated);

        return back()->with('success', 'Class name updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(ClassName $className)
    {
        $className->delete();

        return back()->with('success', 'Class name deleted successfully.');
    }
}
