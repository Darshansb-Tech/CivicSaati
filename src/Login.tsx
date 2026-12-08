
import { useState } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import {
    ShieldCheck,
    Mail,
    Lock,
    Eye,
    EyeOff,
    ArrowLeft,
    Globe,
    Loader2
} from 'lucide-react'

import { supabase } from './lib/supabase'

type AuthMode = 'login' | 'signup' | 'reset'

export default function Login() {
    const navigate = useNavigate()
    const location = useLocation()

    const [mode, setMode] = useState<AuthMode>('login')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState('')
    const [error, setError] = useState('')

    const redirectPath = location.state?.from?.pathname || '/'

    const handleEmailAuth = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        setLoading(true)
        setError('')
        setMessage('')

        try {
            if (mode === 'signup') {
                const { data, error } = await supabase.auth.signUp({
                    email,
                    password,
                    options: {
                        emailRedirectTo: window.location.origin
                    }
                })

                if (error) throw error

                if (data.session) {
                    navigate(redirectPath, { replace: true })
                } else {
                    setMessage(
                        'Account created successfully! Please check your email and confirm your account before logging in.'
                    )
                }
            } else if (mode === 'login') {
                const { error } = await supabase.auth.signInWithPassword({
                    email,
                    password
                })

                if (error) throw error

                navigate(redirectPath, { replace: true })
            } else {
                const { error } = await supabase.auth.resetPasswordForEmail(
                    email,
                    {
                        redirectTo: `${window.location.origin}/reset-password`
                    }
                )

                if (error) throw error

                setMessage(
                    'Password reset link sent! Please check your email.'
                )
            }
        } catch (err: unknown) {
            setError(
                err instanceof Error
                    ? err.message
                    : 'Something went wrong. Please try again.'
            )
        } finally {
            setLoading(false)
        }
    }

    const handleGoogleLogin = async () => {
        setLoading(true)
        setError('')
        setMessage('')

        try {
            const { error } = await supabase.auth.signInWithOAuth({
                provider: 'google',
                options: {
                    redirectTo: `${window.location.origin}${redirectPath}`
                }
            })

            if (error) throw error
        } catch (err: unknown) {
            setError(
                err instanceof Error
                    ? err.message
                    : 'Google login failed. Please try again.'
            )
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-slate-950 flex items-center justify-center px-4 py-10">

            <div className="w-full max-w-md">

                <Link
                    to="/"
                    className="inline-flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition"
                >
                    <ArrowLeft size={18} />
                    Back to CivicSaati
                </Link>

                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl">

                    <div className="flex justify-center mb-5">
                        <div className="bg-emerald-500/10 p-4 rounded-xl">
                            <ShieldCheck
                                size={38}
                                className="text-emerald-400"
                            />
                        </div>
                    </div>

                    <h1 className="text-3xl font-bold text-white text-center">
                        CivicSaati
                    </h1>

                    <p className="text-slate-400 text-center mt-2 mb-8">
                        {mode === 'login'
                            ? 'Welcome back! Sign in to your account.'
                            : mode === 'signup'
                                ? 'Create an account to report civic issues.'
                                : 'Reset your account password.'}
                    </p>

                    {error && (
                        <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-lg mb-5 text-sm">
                            {error}
                        </div>
                    )}

                    {message && (
                        <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-3 rounded-lg mb-5 text-sm">
                            {message}
                        </div>
                    )}

                    {mode !== 'reset' && (
                        <>
                            <button
                                type="button"
                                onClick={handleGoogleLogin}
                                disabled={loading}
                                className="w-full flex items-center justify-center gap-3 bg-white text-slate-900 font-semibold py-3 rounded-xl hover:bg-slate-200 transition disabled:opacity-50"
                            >
                                <Globe size={20} />
                                Continue with Google
                            </button>

                            <div className="flex items-center gap-4 my-6">
                                <div className="h-px bg-slate-700 flex-1" />
                                <span className="text-slate-500 text-sm">
                                    OR
                                </span>
                                <div className="h-px bg-slate-700 flex-1" />
                            </div>
                        </>
                    )}

                    <form onSubmit={handleEmailAuth} className="space-y-5">

                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">
                                Email Address
                            </label>

                            <div className="relative">
                                <Mail
                                    size={18}
                                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                                />

                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="you@example.com"
                                    className="w-full bg-slate-950 border border-slate-700 rounded-xl py-3 pl-10 pr-4 text-white outline-none focus:border-emerald-500"
                                />
                            </div>
                        </div>

                        {mode !== 'reset' && (
                            <div>
                                <label className="block text-sm font-medium text-slate-300 mb-2">
                                    Password
                                </label>

                                <div className="relative">
                                    <Lock
                                        size={18}
                                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                                    />

                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        required
                                        minLength={6}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="Enter your password"
                                        className="w-full bg-slate-950 border border-slate-700 rounded-xl py-3 pl-10 pr-12 text-white outline-none focus:border-emerald-500"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
                                    >
                                        {showPassword ? (
                                            <EyeOff size={18} />
                                        ) : (
                                            <Eye size={18} />
                                        )}
                                    </button>
                                </div>
                            </div>
                        )}

                        {mode === 'login' && (
                            <div className="text-right">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setMode('reset')
                                        setError('')
                                        setMessage('')
                                    }}
                                    className="text-sm text-emerald-400 hover:text-emerald-300"
                                >
                                    Forgot password?
                                </button>
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full flex items-center justify-center gap-2 bg-emerald-500 text-slate-950 font-bold py-3 rounded-xl hover:bg-emerald-400 transition disabled:opacity-50"
                        >
                            {loading && <Loader2 size={18} className="animate-spin" />}

                            {loading
                                ? 'Please wait...'
                                : mode === 'login'
                                    ? 'Sign In'
                                    : mode === 'signup'
                                        ? 'Create Account'
                                        : 'Send Reset Link'}
                        </button>

                    </form>

                    <div className="text-center mt-6 text-sm text-slate-400">

                        {mode === 'login' && (
                            <>
                                Don't have an account?{' '}
                                <button
                                    onClick={() => {
                                        setMode('signup')
                                        setError('')
                                        setMessage('')
                                    }}
                                    className="text-emerald-400 font-semibold hover:text-emerald-300"
                                >
                                    Sign Up
                                </button>
                            </>
                        )}

                        {mode === 'signup' && (
                            <>
                                Already have an account?{' '}
                                <button
                                    onClick={() => {
                                        setMode('login')
                                        setError('')
                                        setMessage('')
                                    }}
                                    className="text-emerald-400 font-semibold hover:text-emerald-300"
                                >
                                    Sign In
                                </button>
                            </>
                        )}

                        {mode === 'reset' && (
                            <button
                                onClick={() => {
                                    setMode('login')
                                    setError('')
                                    setMessage('')
                                }}
                                className="text-emerald-400 font-semibold hover:text-emerald-300"
                            >
                                Back to Sign In
                            </button>
                        )}

                    </div>

                </div>

                <p className="text-slate-600 text-xs text-center mt-6">
                    CivicSaati — Smart Community Civic Issue Reporting & Monitoring System
                </p>

            </div>
        </div>
    )
}
