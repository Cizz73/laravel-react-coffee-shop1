<?php
namespace App\Http\Requests;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rules\Password;
class SignupRequest extends FormRequest
{
public function authorize(): bool
{
return true;
}

public function rules(): array
{
return [
'name' => 'required|string|min:3|max:55',
'email' => 'required|email|unique:users,email',
'password' => [
'required',
'confirmed',
Password::min(6)
->letters()
->symbols()
->numbers()
],
'password_confirmation' => 'required'
];
}
public function messages()
{
    return [
        'name.required' => 'Имя обязательно',
        'name.min' => 'Имя должно быть не менее 3 символов',
        'name.max' => 'Имя не должно превышать 55 символов',
        'email.required' => 'Email обязателен',
        'email.email' => 'Email должен быть валидным',
        'email.unique' => 'Этот email уже зарегистрирован',
        'password.required' => 'Пароль обязателен',
        'password.min' => 'Пароль должен быть не менее 6 символов',
        'password.letters' => 'Пароль должен содержать буквы',
        'password.symbols' => 'Пароль должен содержать спецсимволы',
        'password.numbers' => 'Пароль должен содержать цифры',
        'password.confirmed' => 'Пароли не совпадают',
        'password_confirmation.required' => 'Подтверждение пароля обязательно'
    ];
}
}
