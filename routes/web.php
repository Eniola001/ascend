<?php

use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
    foreach ([
        'roadmap' => ['My Roadmap', 'Your structured path into full-stack and AI engineering.'],
        'lessons' => ['Lessons', 'Concepts, deliberate practice and independent application.'],
        'study-planner' => ['Study Planner', 'Build a sustainable rhythm for focused learning.'],
        'assessments' => ['Assessments', 'Demonstrate understanding, application and engineering judgement.'],
        'skills' => ['Skills', 'A record of demonstrated competence, backed by evidence.'],
        'projects' => ['Projects', 'Build, review and defend professional engineering work.'],
        'ai-mentor' => ['AI Mentor', 'Guidance for your learning journey, with you in control.'],
    ] as $path => [$title, $description]) {
        Route::inertia($path, 'module-placeholder', compact('title', 'description'))->name($path);
    }
});

require __DIR__.'/settings.php';
