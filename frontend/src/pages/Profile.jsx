import { useAuth } from '../context/AuthContext'

export default function Profile() {
    const { user } = useAuth()
    if (!user) return null

    const fields = [
        { label: 'Full Name', value: user.name },
        { label: 'Email', value: user.email },
        { label: 'Phone', value: user.phone },
        { label: 'Company', value: user.company_name },
        { label: 'GSTIN', value: user.gstin },
        { label: 'Address', value: user.address },
        { label: 'City', value: user.city },
        { label: 'State', value: user.state },
        { label: 'Pincode', value: user.pincode },
    ]

    return (
        <div className="max-w-3xl mx-auto px-4 py-10">
            <h2 className="text-3xl font-bold mb-2">My Profile</h2>
            <p className="text-slate-500 mb-8">Your wholesale B2B account details.</p>

            <div className="card p-8">
                <div className="flex items-center gap-4 mb-8 pb-8 border-b border-slate-200 dark:border-slate-800">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="material-symbols-outlined text-primary text-3xl">person</span>
                    </div>
                    <div>
                        <h3 className="text-xl font-bold">{user.name}</h3>
                        <p className="text-sm text-slate-500">{user.company_name || 'Individual Account'}</p>
                        <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded mt-1 inline-block ${user.is_approved ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                            {user.is_approved ? 'Verified' : 'Pending Approval'}
                        </span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {fields.map(({ label, value }) => value && (
                        <div key={label}>
                            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">{label}</p>
                            <p className="font-medium">{value}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
