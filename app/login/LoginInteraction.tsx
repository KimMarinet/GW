'use client';

import { useState } from 'react';
import { Button, Modal, Transition } from '@mantine/core';
import LoginForm from './LoginForm';
import SignupForm from './SignupForm';

export default function LoginInteraction() {
    const [showModal, setShowModal] = useState(false);
    const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');

    const handleOpenModal = () => {
        setAuthMode('login');
        setShowModal(true);
    };

    return (
        <>
            {/* Header Login Button */}
            <button
                onClick={handleOpenModal}
                className="flex items-center px-6 py-3 bg-black text-white rounded-full font-medium hover:bg-gray-900 transition-all transform hover:scale-105 shadow-lg group"
            >
                <span className="mr-2">Log In</span>
                <svg
                    className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
            </button>

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
                        onClick={() => setShowModal(false)}
                    />

                    <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 lg:p-10 shadow-2xl ring-1 ring-white/10 w-full max-w-md animate-scale-up">
                        <button
                            onClick={() => setShowModal(false)}
                            className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                        >
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>

                        <div className="mb-8 text-center">
                            <h2 className="text-2xl font-bold text-white mb-2">
                                {authMode === 'login' ? 'Welcome Back' : 'Create Account'}
                            </h2>
                            <p className="text-gray-400 text-sm">
                                {authMode === 'login' ? 'Please enter your details to sign in.' : 'Join us to start your journey.'}
                            </p>
                        </div>

                        {authMode === 'login' ? (
                            <>
                                <LoginForm />
                                <div className="mt-6 text-center">
                                    <button
                                        onClick={() => setAuthMode('signup')}
                                        className="text-gray-400 hover:text-white text-sm font-medium transition-colors"
                                    >
                                        Don't have an account? <span className="text-blue-400 hover:underline">Sign up</span>
                                    </button>
                                </div>
                            </>
                        ) : (
                            <SignupForm onBack={() => setAuthMode('login')} />
                        )}
                    </div>
                </div>
            )}
        </>
    );
}
