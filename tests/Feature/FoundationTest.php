<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class FoundationTest extends TestCase
{
    use RefreshDatabase;

    public function test_future_modules_require_verified_authentication(): void
    {
        foreach (['roadmap', 'lessons', 'study-planner', 'assessments', 'skills', 'projects', 'ai-mentor'] as $route) {
            $this->get(route($route))->assertRedirect(route('login'));
        }

        $user = User::factory()->unverified()->create();
        foreach (['dashboard', 'roadmap', 'lessons', 'study-planner', 'assessments', 'skills', 'projects', 'ai-mentor'] as $route) {
            $this->actingAs($user)->get(route($route))->assertRedirect(route('verification.notice'));
        }
    }

    public function test_verified_learners_receive_explicit_module_placeholders(): void
    {
        $this->actingAs(User::factory()->create());
        foreach (['roadmap' => 'My Roadmap', 'lessons' => 'Lessons', 'study-planner' => 'Study Planner', 'assessments' => 'Assessments', 'skills' => 'Skills', 'projects' => 'Projects', 'ai-mentor' => 'AI Mentor'] as $route => $title) {
            $this->get(route($route))->assertOk()->assertInertia(fn (Assert $page) => $page->component('module-placeholder')->where('title', $title));
        }
    }

    public function test_independent_accounts_can_register_and_duplicate_email_is_rejected(): void
    {
        foreach (['first@example.test', 'second@example.test'] as $email) {
            $this->post(route('register.store'), ['name' => 'Learner', 'email' => $email, 'password' => 'password', 'password_confirmation' => 'password'])->assertRedirect('/dashboard');
            $this->assertAuthenticated();
            $this->post(route('logout'));
        }
        $this->assertDatabaseCount('users', 2);
        $this->post(route('register.store'), ['name' => 'Duplicate', 'email' => 'first@example.test', 'password' => 'password', 'password_confirmation' => 'password'])->assertSessionHasErrors('email');
        $this->assertDatabaseCount('users', 2);
    }
}
