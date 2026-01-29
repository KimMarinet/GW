'use client';

import { useState } from 'react';
import { TextInput, PasswordInput, Button, Stack } from '@mantine/core';

interface SignupFormProps {
    onBack: () => void;
}

export default function SignupForm({ onBack }: SignupFormProps) {
    const [loading, setLoading] = useState(false);
    const [loginId, setLoginId] = useState('');
    const [password, setPassword] = useState('');
    const [passwordConfirm, setPasswordConfirm] = useState('');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (password !== passwordConfirm) {
            setError('비밀번호가 일치하지 않습니다.');
            return;
        }

        setLoading(true);
        try {
            const res = await fetch('/api/auth/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ login_id: loginId, password, name, email }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || '회원가입에 실패했습니다.');
            }

            alert('회원가입이 완료되었습니다. 로그인해주세요.');
            onBack(); // Switch back to login form
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const inputStyles = {
        label: { color: '#d1d5db', marginBottom: '6px' },
        input: {
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            color: 'white',
            padding: '22px 16px',
            borderRadius: '12px',
        },
    };

    return (
        <form onSubmit={handleSubmit}>
            <Stack gap="md">
                <TextInput
                    label="ID"
                    placeholder="Enter your ID"
                    required
                    value={loginId}
                    onChange={(e) => setLoginId(e.currentTarget.value)}
                    styles={inputStyles}
                />

                <TextInput
                    label="Name"
                    placeholder="Enter your Name"
                    required
                    value={name}
                    onChange={(e) => setName(e.currentTarget.value)}
                    styles={inputStyles}
                />

                <TextInput
                    label="Email"
                    placeholder="Enter your Email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.currentTarget.value)}
                    styles={inputStyles}
                />

                <PasswordInput
                    label="Password"
                    placeholder="••••••••"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.currentTarget.value)}
                    styles={{
                        ...inputStyles,
                        innerInput: { height: '100%', color: 'white' }
                    }}
                />

                <PasswordInput
                    label="Confirm Password"
                    placeholder="••••••••"
                    required
                    value={passwordConfirm}
                    onChange={(e) => setPasswordConfirm(e.currentTarget.value)}
                    styles={{
                        ...inputStyles,
                        innerInput: { height: '100%', color: 'white' }
                    }}
                />

                {error && (
                    <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-200 text-sm flex items-center">
                        <svg className="w-5 h-5 mr-3 text-red-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {error}
                    </div>
                )}

                <div className="pt-2 space-y-3">
                    <Button
                        fullWidth
                        size="lg"
                        loading={loading}
                        type="submit"
                        styles={{
                            root: {
                                background: 'linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)',
                                borderRadius: '12px',
                                height: '50px',
                                fontSize: '16px',
                                fontWeight: 600,
                            },
                        }}
                    >
                        Create Account
                    </Button>
                    <Button
                        fullWidth
                        variant="subtle"
                        size="lg"
                        onClick={onBack}
                        styles={{
                            root: {
                                color: '#d1d5db',
                                borderRadius: '12px',
                                '&:hover': {
                                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                                    color: 'white',
                                }
                            }
                        }}
                    >
                        Back to Login
                    </Button>
                </div>
            </Stack>
        </form>
    );
}
