<?php

namespace Workdo\LandingPage\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Workdo\LandingPage\Models\Contact;

class ContactController extends Controller
{
    public function index(Request $request)
    {
        if (Auth::user()->can('manage-contacts')) {
            $contacts = Contact::query()
                ->when($request->filled('search'), function ($query) use ($request) {
                    $search = $request->search;
                    $query->where(function ($q) use ($search) {
                        $q->where('name', 'like', "%{$search}%")
                            ->orWhere('email', 'like', "%{$search}%")
                            ->orWhere('subject', 'like', "%{$search}%");
                    });
                })
                ->when(
                    $request->filled('sort'),
                    fn($q) => $q->orderBy($request->sort, $request->get('direction', 'asc')),
                    fn($q) => $q->latest('created_at')
                )
                ->paginate($request->get('per_page', 10))
                ->withQueryString();

            return Inertia::render('LandingPage/Contacts/Index', [
                'contacts' => $contacts,
                'filters' => $request->only(['search', 'sort', 'direction']),
            ]);
        } else {
            return back()->with('error', __('Permission denied'));
        }
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'subject' => 'required|string|max:1000',
            'message' => 'required|string|max:5000',
        ]);

        Contact::create([
            'name' => $validated['name'],
            'email' => $validated['email'],
            'subject' => $validated['subject'],
            'message' => $validated['message'],
        ]);

        return back()->with('success', __('Thank you for your message! We will get back to you soon.'));
    }

    public function destroy(Contact $contact)
    {
        if (!Auth::user()->can('delete-contacts')) {
            return back()->with('error', __('Permission denied'));
        }

        $contact->delete();

        return back()->with('success', __('The contact has been deleted.'));
    }
}
