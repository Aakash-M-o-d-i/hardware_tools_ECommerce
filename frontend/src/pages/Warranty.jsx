import { Link } from 'react-router-dom'

export default function Warranty() {
    const policies = [
        {
            title: 'Power Tools - 3 Year Limited Warranty',
            icon: 'precision_manufacturing',
            content: 'Our power tool line is covered against manufacturing defects for 36 months from the date of wholesale delivery. This includes motor failure, electronic control boards, and drivetrain components under normal industrial usage conditions.',
            features: ['Motor & Drivetrain', 'Battery Systems', 'Logic Boards', 'Housing Integrity']
        },
        {
            title: 'Measuring Tapes - Lifetime Replacement',
            icon: 'straighten',
            content: 'Lifetime guarantee on blade retraction and spring mechanisms. If the tape fails to retract or the markings become illegible due to manufacturing quality, Tekin Enterprises provides 1:1 replacement with the latest equivalent model.',
            features: ['Spring Mechanism', 'Nylon Coating', 'Blade Retraction', 'Marking Legibility']
        },
        {
            title: 'Hand Tools - Lifetime Commercial Warranty',
            icon: 'handyman',
            content: 'Professional grade hand tools (wrenches, pliers, hammers) are guaranteed against breakage, cracking, or material failure for the lifetime of the product in a professional environment.',
            features: ['Structural Integrity', 'Chrome Vanadium Finish', 'Grip Durability', 'Joint Performance']
        }
    ]

    const rmaSteps = [
        { id: 1, title: 'Submit Ticket', desc: "Upload product photos and batch numbers via 'The Service Bay' portal. Initial triage is completed within 4 hours." },
        { id: 2, title: 'Shipping Label', desc: 'Once approved, an automated prepaid freight label is generated. Consolidated pallet shipping available for bulk returns.' },
        { id: 3, title: '1:1 Credit or Swap', desc: 'Within 48 hours of receipt, we issue a wholesale credit note or ship replacement units directly to your facility.' }
    ]

    return (
        <div className="bg-slate-50 dark:bg-bg-dark min-h-screen transition-colors">
            {/* Hero Section */}
            <div className="bg-white dark:bg-bg-dark border-b border-slate-200 dark:border-slate-800 py-20 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <div className="inline-flex items-center justify-center p-6 bg-primary/10 rounded-full border border-primary/20 mb-8 shadow-inner shadow-primary/5 group transition-all">
                        <span className="material-symbols-outlined text-7xl text-primary font-bold group-hover:scale-110 transition-transform">verified_user</span>
                    </div>
                    <h1 className="text-5xl lg:text-7xl font-black tracking-tighter text-slate-900 dark:text-white mb-6 uppercase italic">
                        The <span className="text-primary italic">Ironclad</span> Guarantee
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 text-xl font-medium max-w-2xl mx-auto leading-relaxed">
                        Premium Wholesale Warranty Policies & RMA Procedures. Our commitment to quality ensures your business operations remain uninterrupted.
                    </p>
                    <div className="mt-10 flex flex-wrap justify-center gap-4">
                        <button className="flex items-center gap-3 px-8 py-4 bg-bg-dark dark:bg-slate-800 text-white border border-slate-700 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-slate-800 transition-all shadow-xl active:scale-95">
                            <span className="material-symbols-outlined text-lg font-bold">download</span>
                            Download Policy PDF
                        </button>
                    </div>
                </div>
            </div>

            <main className="max-w-7xl mx-auto px-4 py-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                    {/* Left: Policies */}
                    <div className="lg:col-span-7">
                        <div className="flex items-center gap-4 mb-10">
                            <div className="bg-primary/20 p-2 rounded-lg">
                                <span className="material-symbols-outlined text-primary text-3xl font-bold">inventory_2</span>
                            </div>
                            <h2 className="text-3xl font-black dark:text-white uppercase tracking-tight italic">Product Line <span className="text-primary">Policies</span></h2>
                        </div>

                        <div className="space-y-6">
                            {policies.map((p, i) => (
                                <details key={i} className="group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-xl transition-all duration-300" open={i === 0}>
                                    <summary className="flex cursor-pointer items-center justify-between p-8 list-none">
                                        <div className="flex items-center gap-6">
                                            <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-bg-dark border border-slate-100 dark:border-slate-800 flex items-center justify-center group-open:bg-primary group-open:border-primary transition-colors">
                                                <span className="material-symbols-outlined text-slate-400 dark:text-primary group-open:text-bg-dark transition-colors font-bold">{p.icon}</span>
                                            </div>
                                            <span className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tight italic">{p.title}</span>
                                        </div>
                                        <span className="material-symbols-outlined text-slate-400 group-open:rotate-180 transition-transform font-bold">expand_more</span>
                                    </summary>
                                    <div className="px-8 pb-8 pt-2 border-t border-slate-50 dark:border-slate-800/50">
                                        <p className="text-slate-500 dark:text-slate-400 leading-relaxed mb-8 font-medium italic">
                                            {p.content}
                                        </p>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {p.features?.map((f, fi) => (
                                                <div key={fi} className="flex items-center gap-3 text-sm font-bold text-slate-700 dark:text-slate-300">
                                                    <span className="material-symbols-outlined text-primary text-sm font-bold">check_circle</span>
                                                    {f}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </details>
                            ))}
                        </div>
                    </div>

                    {/* Right: RMA Flow */}
                    <div className="lg:col-span-5">
                        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-10 shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-8 opacity-5">
                                <span className="material-symbols-outlined text-[10rem] font-bold">published_with_changes</span>
                            </div>

                            <div className="flex items-center gap-4 mb-12 relative z-10">
                                <div className="bg-primary p-2 rounded-lg">
                                    <span className="material-symbols-outlined text-bg-dark text-3xl font-bold">published_with_changes</span>
                                </div>
                                <h2 className="text-3xl font-black dark:text-white uppercase tracking-tight italic">B2B <span className="text-primary italic">RMA</span> Process</h2>
                            </div>

                            <div className="relative space-y-16 pl-4">
                                {/* Vertical Path Line */}
                                <div className="absolute left-[38px] top-4 bottom-4 w-1 bg-gradient-to-b from-primary via-primary/50 to-transparent rounded-full shadow-[0_0_15px_rgba(249,128,6,0.3)]"></div>

                                {rmaSteps.map((step) => (
                                    <div key={step.id} className="relative flex items-start gap-8 group">
                                        <div className="z-10 w-20 h-20 rounded-2xl bg-white dark:bg-bg-dark border-4 border-slate-100 dark:border-slate-800 flex items-center justify-center text-slate-300 font-black text-2xl shadow-xl transition-all group-hover:border-primary group-hover:text-primary active:scale-95 cursor-default">
                                            {step.id < 10 ? `0${step.id}` : step.id}
                                        </div>
                                        <div className="flex-1 pt-2">
                                            <h3 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tighter italic mb-2">{step.title}</h3>
                                            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium leading-relaxed">{step.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-16 p-8 bg-primary/5 rounded-2xl border border-primary/20 relative z-10 overflow-hidden group">
                                <div className="absolute -right-4 -bottom-4 opacity-10 group-hover:scale-110 transition-transform">
                                    <span className="material-symbols-outlined text-[6rem] font-bold">bolt</span>
                                </div>
                                <div className="flex items-center gap-3 mb-3">
                                    <span className="material-symbols-outlined text-primary font-bold">bolt</span>
                                    <h4 className="font-black text-slate-900 dark:text-white uppercase tracking-widest text-xs italic">Fast-Track RMA</h4>
                                </div>
                                <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 font-medium leading-relaxed">
                                    Gold tier partners qualify for instant swap without returning defective units under $500 value.
                                </p>
                                <button className="w-full py-4 bg-primary text-bg-dark text-xs font-black rounded-xl hover:bg-primary/90 transition-all uppercase tracking-[0.2em] shadow-lg shadow-primary/20">
                                    Apply for Instant Swap
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Reliability Banner */}
                <div className="mt-24">
                    <div className="relative w-full h-[350px] rounded-3xl overflow-hidden bg-bg-dark border border-slate-800 group shadow-2xl">
                        <div className="absolute inset-0 bg-gradient-to-r from-bg-dark via-bg-dark/40 to-transparent z-10"></div>
                        <img
                            src="/assets/warranty/warranty-bg.png"
                            alt="Quality Lab"
                            className="absolute inset-0 w-full h-full object-cover grayscale opacity-30 group-hover:scale-105 transition-transform duration-1000"
                        />
                        <div className="absolute inset-0 flex flex-col justify-center px-16 z-20 max-w-2xl">
                            <span className="text-primary font-black tracking-[0.4em] text-[10px] uppercase mb-4 inline-block">Quality Control Laboratory</span>
                            <h2 className="text-4xl lg:text-5xl font-black text-white mb-6 uppercase tracking-tighter italic leading-none">
                                Tested to <span className="text-primary italic">Destruction</span>
                            </h2>
                            <p className="text-slate-400 text-lg font-medium mb-8 leading-relaxed">
                                Our RMA data feeds directly back into our engineering department, ensuring that every claim contributes to building a stronger, more resilient product line.
                            </p>
                            <div className="flex gap-12">
                                <div className="flex flex-col">
                                    <span className="text-4xl font-black text-white italic">99.8%</span>
                                    <span className="text-[10px] uppercase font-black text-slate-500 tracking-widest">Reliability Rate</span>
                                </div>
                                <div className="w-px h-12 bg-slate-800"></div>
                                <div className="flex flex-col">
                                    <span className="text-4xl font-black text-white italic">&lt;24h</span>
                                    <span className="text-[10px] uppercase font-black text-slate-500 tracking-widest">Response Time</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    )
}
