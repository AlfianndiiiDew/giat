import React from 'react'

function HowItWorksSection() {
    return (
        <>
            <section id="how" className="py-24 px-6 relative">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-extrabold text-center mb-20 text-slate-900 tracking-tight">How it works</h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
                        
                        {/* Connecting Line (Desktop Only) */}
                        {/* Gradasi line dari abu ke merah tipis */}
                        <div className="hidden md:block absolute top-12 left-0 w-full h-1 bg-gradient-to-r from-slate-500 via-red-500 to-slate-500 rounded-full"></div>

                        {/* Step 1 */}
                        <div className="relative text-center group">
                            <div className="w-24 h-24 bg-white border-4 border-slate-50 group-hover:border-red-100 rounded-full flex items-center justify-center mx-auto mb-6 relative z-10 shadow-xl shadow-slate-200/50 transition-all duration-300 transform group-hover:-translate-y-1">
                                <span className="text-3xl font-bold text-slate-600 group-hover:text-red-600 transition-colors">1</span>
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-slate-900">Setup Brand</h3>
                            <p className="text-slate-600 text-sm leading-relaxed px-4">Input your website, category, and paste some example captions. AI analyzes your voice.</p>
                        </div>

                        {/* Step 2 */}
                        <div className="relative text-center group">
                            <div className="w-24 h-24 bg-white border-4 border-slate-50 group-hover:border-red-100 rounded-full flex items-center justify-center mx-auto mb-6 relative z-10 shadow-xl shadow-slate-200/50 transition-all duration-300 transform group-hover:-translate-y-1">
                                <span className="text-3xl font-bold text-slate-600 group-hover:text-red-600 transition-colors">2</span>
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-slate-900">Add Knowledge</h3>
                            <p className="text-slate-600 text-sm leading-relaxed px-4">Add FAQs, product lists, or notes. The agent stores this to ensure accuracy.</p>
                        </div>

                        {/* Step 3 */}
                        <div className="relative text-center group">
                            <div className="w-24 h-24 bg-white border-4 border-slate-50 group-hover:border-red-100 rounded-full flex items-center justify-center mx-auto mb-6 relative z-10 shadow-xl shadow-slate-200/50 transition-all duration-300 transform group-hover:-translate-y-1">
                                <span className="text-3xl font-bold text-slate-600 group-hover:text-red-600 transition-colors">3</span>
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-slate-900">Auto-Generate</h3>
                            <p className="text-slate-600 text-sm leading-relaxed px-4">Click "Generate Weekly Pack" and get 5-7 days of content in seconds.</p>
                        </div>
                        
                    </div>
                </div>
            </section>
        </>
    )
}

export default HowItWorksSection