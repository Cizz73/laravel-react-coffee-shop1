<?php
namespace App\Http\Requests;
use Illuminate\Foundation\Http\FormRequest;
class LoginRequest extends FormRequest
{
public function authorize(): bool
{
return true;
}
public function rules(): array
{
return [
'email' => 'required|email|exists:users,email',
'password' => 'required'
];
}
public function messages()
{
    return [
        'email.required' => 'Email обязателен',
        'email.email' => 'Email должен быть валидным',
        'email.exists' => 'Email не найден в системе',
        'password.required' => 'Пароль обязателен'
    ];
}
}
