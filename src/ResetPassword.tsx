
import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from './lib/supabase'

export default function ResetPassword() {
    const navigate = useNavigate()
    const [password, setPassword] = useState('')
    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(false)

    const handleReset = async (e: FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setMessage('')

        const { error } = await supabase.auth.updateUser({ password })

        if (error) {
            setMessage(error.message)
        } else {
            setMessage('Password updated successfully!')
            setTimeout(() => navigate('/login'), 1500)
        }

        setLoading(false)
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
            <form
                onSubmit={handleReset}
                className="w-full max-w-md rounded-2xl bg-slate-900 p-8 border border-slate-800 space-y-4"
            >
                <h1 className="text-2xl font-bold text-white text-center">
                    Reset Password
                </h1>

                <input
                    type="password"
                    placeholder="New password (minimum 6 characters)"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    minLength={6}
                    required
                    className="w-full rounded-lg bg-slate-800 border border-slate-700 p-3 text-white"
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-lg bg-emerald-500 p-3 font-semibold text-slate-950 disabled:opacity-50"
                >
                    {loading ? 'Updating...' : 'Update Password'}
                </button>

                {message && (
                    <p className="text-center text-sm text-blue-300">{message}</p>
                )}
            </form>
        </div>
    )
}
