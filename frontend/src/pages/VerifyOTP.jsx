import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import { authAPI } from '../services/api'

export default function VerifyOTP() {
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()
    const email = searchParams.get('email') || ''
    const [otp, setOtp] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const [resendCooldown, setResendCooldown] = useState(30)
    const [message, setMessage] = useState('')

    useEffect(() => {
        if (!email) navigate('/login', { replace: true })
    }, [email, navigate])

    useEffect(() => {
        if (resendCooldown > 0) {
            const timer = setTimeout(() => setResendCooldown(resendCooldown - 1), 1000)
            return () => clearTimeout(timer)
        }
    }, [resendCooldown])

    const handleVerify = async (e) => {
        e.preventDefault()
        if (otp.length !== 6) return setError('Enter a valid 6-digit OTP')
        setError('')
        setLoading(true)
        try {
            const res = await authAPI.verifyOtp({ email, otp })
            localStorage.setItem('tekin_token', res.data.token)
            localStorage.setItem('tekin_user', JSON.stringify(res.data.user))
            navigate('/', { replace: true })
            window.location.reload()
        } catch (err) {
            setError(err.response?.data?.error || 'Invalid OTP')
        } finally {
            setLoading(false)
        }
    }

    const handleResend = async () => {
        setError('')
        setMessage('')
        try {
            const res = await authAPI.sendOtp({ email })
            setMessage('OTP resent successfully!')
            setResendCooldown(30)
            // Dev mode: show OTP
            if (res.data.dev_otp) {
                setMessage(`OTP resent! Dev code: ${res.data.dev_otp}`)
            }
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to resend OTP')
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-bg-light dark:bg-bg-dark">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <div className="flex justify-center items-center gap-3 mb-6">
                        <span className="material-symbols-outlined text-primary text-4xl">precision_manufacturing</span>
                        <span className="text-2xl font-bold">Tekin Enterprises</span>
                    </div>
                    <div className="w-20 h-20 mx-auto mb-6 bg-primary/10 rounded-2xl flex items-center justify-center">
                        <span className="material-symbols-outlined text-primary text-4xl">mark_email_read</span>
                    </div>
                    <h2 className="text-3xl font-bold">Verify Your Email</h2>
                    <p className="mt-3 text-slate-500 text-sm">
                        We've sent a 6-digit verification code to
                    </p>
                    <p className="font-bold text-primary mt-1">{email}</p>
                </div>

                <div className="card p-8">
                    {error && (
                        <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 px-4 py-3 rounded-lg text-sm font-medium mb-6">{error}</div>
                    )}
                    {message && (
                        <div className="bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 px-4 py-3 rounded-lg text-sm font-medium mb-6">{message}</div>
                    )}

                    <form onSubmit={handleVerify} className="space-y-6">
                        <div>
                            <label className="block text-sm font-semibold mb-2">Enter OTP Code</label>
                            <input
                                type="text"
                                inputMode="numeric"
                                maxLength={6}
                                value={otp}
                                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                                className="input-field h-16 text-center text-3xl font-mono tracking-[0.5em] placeholder:tracking-normal placeholder:text-base"
                                placeholder="000000"
                                autoFocus
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading || otp.length !== 6}
                            className="w-full h-14 btn-primary flex items-center justify-center gap-2 text-lg disabled:opacity-50"
                        >
                            {loading ? (
                                <><span className="material-symbols-outlined animate-spin text-lg">progress_activity</span> Verifying...</>
                            ) : (
                                <>Verify Email <span className="material-symbols-outlined">verified</span></>
                            )}
                        </button>
                    </form>

                    <div className="mt-6 text-center">
                        <p className="text-sm text-slate-500 mb-2">Didn't receive the code?</p>
                        <button
                            onClick={handleResend}
                            disabled={resendCooldown > 0}
                            className="text-primary font-bold text-sm hover:underline disabled:opacity-50 disabled:no-underline"
                        >
                            {resendCooldown > 0 ? `Resend OTP in ${resendCooldown}s` : 'Resend OTP'}
                        </button>
                    </div>

                    <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 text-center">
                        <Link to="/login" className="text-sm text-slate-500 hover:text-primary transition-colors">
                            ← Back to Login
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}
