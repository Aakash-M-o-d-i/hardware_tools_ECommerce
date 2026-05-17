import { Link } from 'react-router-dom'

export default function NotFound() {
    return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
            <span className="material-symbols-outlined text-[6rem] text-slate-300 mb-4">error</span>
            <h1 className="text-4xl font-bold mb-2">404 — Page Not Found</h1>
            <p className="text-slate-500 mb-8">The page you're looking for doesn't exist or has been moved.</p>
            <Link to="/" className="btn-primary px-8 py-3 inline-flex items-center gap-2">
                Back to Home <span className="material-symbols-outlined">arrow_forward</span>
            </Link>
        </div>
    )
}
