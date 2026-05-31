<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Student;
use App\Models\Teacher;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;

class UserController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Inertia::render('admin/users/index', [
            'users' => User::with(['teacher', 'student'])->latest()->get(),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users',
            'password' => 'required|string|min:8',
            'role' => 'required|string|in:admin,superadmin,teacher,student',
            // Teacher fields
            'nip' => 'required_if:role,teacher|nullable|string|max:255',
            'degree' => 'required_if:role,teacher|nullable|string|max:255',
            'phone' => 'required_if:role,teacher|nullable|string|max:255',
            'teacher_gender' => 'required_if:role,teacher|nullable|string|in:male,female',
            'teacher_address' => 'required_if:role,teacher|nullable|string',
            // Student fields
            'nisn' => 'required_if:role,student|nullable|string|max:255',
            'guardian_name' => 'required_if:role,student|nullable|string|max:255',
            'guardian_phone' => 'required_if:role,student|nullable|string|max:255',
            'student_gender' => 'required_if:role,student|nullable|string|in:male,female',
            'student_address' => 'required_if:role,student|nullable|string',
        ]);

        DB::transaction(function () use ($validated) {
            $user = User::create([
                'name' => $validated['name'],
                'email' => $validated['email'],
                'password' => Hash::make($validated['password']),
                'role' => $validated['role'],
            ]);

            if ($validated['role'] === 'teacher') {
                Teacher::create([
                    'user_id' => $user->id,
                    'nip' => $validated['nip'],
                    'degree' => $validated['degree'],
                    'phone' => $validated['phone'],
                    'gender' => $validated['teacher_gender'] === 'male' ? 'M' : 'F',
                    'address' => $validated['teacher_address'],
                ]);
            } elseif ($validated['role'] === 'student') {
                Student::create([
                    'user_id' => $user->id,
                    'nisn' => $validated['nisn'],
                    'gender' => $validated['student_gender'] === 'male' ? 'M' : 'F',
                    'guardian_name' => $validated['guardian_name'],
                    'guardian_phone' => $validated['guardian_phone'],
                    'address' => $validated['student_address'],
                ]);
            }
        });

        return back()->with('success', 'User created successfully.');
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, User $user)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users,email,'.$user->id,
            'password' => 'nullable|string|min:8',
            'role' => 'required|string|in:admin,superadmin,teacher,student',
            // Teacher fields
            'nip' => 'required_if:role,teacher|nullable|string|max:255',
            'degree' => 'required_if:role,teacher|nullable|string|max:255',
            'phone' => 'required_if:role,teacher|nullable|string|max:255',
            'teacher_gender' => 'required_if:role,teacher|nullable|string|in:male,female',
            'teacher_address' => 'required_if:role,teacher|nullable|string',
            // Student fields
            'nisn' => 'required_if:role,student|nullable|string|max:255',
            'guardian_name' => 'required_if:role,student|nullable|string|max:255',
            'guardian_phone' => 'required_if:role,student|nullable|string|max:255',
            'student_gender' => 'required_if:role,student|nullable|string|in:male,female',
            'student_address' => 'required_if:role,student|nullable|string',
        ]);

        DB::transaction(function () use ($validated, $user) {
            $userData = [
                'name' => $validated['name'],
                'email' => $validated['email'],
                'role' => $validated['role'],
            ];

            if ($validated['password']) {
                $userData['password'] = Hash::make($validated['password']);
            }

            $user->update($userData);

            if ($validated['role'] === 'teacher') {
                Teacher::updateOrCreate(
                    ['user_id' => $user->id],
                    [
                        'nip' => $validated['nip'],
                        'degree' => $validated['degree'],
                        'phone' => $validated['phone'],
                        'gender' => $validated['teacher_gender'] === 'male' ? 'M' : 'F',
                        'address' => $validated['teacher_address'],
                    ]
                );
                // Delete student profile if role changed from student to teacher
                Student::where('user_id', $user->id)->delete();
            } elseif ($validated['role'] === 'student') {
                Student::updateOrCreate(
                    ['user_id' => $user->id],
                    [
                        'nisn' => $validated['nisn'],
                        'gender' => $validated['student_gender'] === 'male' ? 'M' : 'F',
                        'guardian_name' => $validated['guardian_name'],
                        'guardian_phone' => $validated['guardian_phone'],
                        'address' => $validated['student_address'],
                    ]
                );
                // Delete teacher profile if role changed from teacher to student
                Teacher::where('user_id', $user->id)->delete();
            } else {
                // Delete profiles if role changed to admin/superadmin
                Teacher::where('user_id', $user->id)->delete();
                Student::where('user_id', $user->id)->delete();
            }
        });

        return back()->with('success', 'User updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(User $user)
    {
        $user->delete(); // Cascading delete should handle profiles if configured in migrations, otherwise manual.

        return back()->with('success', 'User deleted successfully.');
    }
}
