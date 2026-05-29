<?php

namespace App\Http\Responses;

use Illuminate\Http\Request;
use Laravel\Fortify\Contracts\LoginResponse as LoginResponseContract;
use Symfony\Component\HttpFoundation\Response;

class LoginResponse implements LoginResponseContract
{
    /**
     * Create an HTTP response that represents the object.
     *
     * @param  Request  $request
     * @return Response
     */
    public function toResponse($request)
    {
        $role = $request->user()->role;

        $url = match ($role) {
            'superadmin' => '/superadmin/dashboard',
            'admin' => '/admin/dashboard',
            'teacher' => '/teacher/dashboard',
            'student' => '/dashboard',
            default => '/dashboard',
        };

        return redirect()->intended($url);
    }
}
