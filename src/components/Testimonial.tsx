'use client'

import { useState, useRef, useEffect } from 'react'
import Image, { StaticImageData } from 'next/image'
import { Transition } from '@headlessui/react'
import { Sparkles } from 'lucide-react'

interface Testimonial {
    img: StaticImageData
    quote: string
    name: string
    role: string
}

export default function Testimonial({ testimonials }: { testimonials: Testimonial[] }) {
    const testimonialsRef = useRef<HTMLDivElement>(null)
    const [active, setActive] = useState<number>(0)
    const [autorotate, setAutorotate] = useState<boolean>(true)
    const autorotateTiming: number = 7000

    useEffect(() => {
        if (!autorotate) return
        const interval = setInterval(() => {
            setActive(active + 1 === testimonials.length ? 0 : active => active + 1)
        }, autorotateTiming)
        return () => clearInterval(interval)
    }, [active, autorotate])

    const heightFix = () => {
        if (testimonialsRef.current && testimonialsRef.current.parentElement) testimonialsRef.current.parentElement.style.height = `${testimonialsRef.current.clientHeight}px`
    }

    useEffect(() => {
        heightFix()
    }, [])

    return (
        <div className="w-full max-w-3xl mx-auto text-center mt-10 mb-20">
            {/* Testimonial Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-50 border border-red-100 text-xs font-bold text-red-600 mb-8 shadow-sm">
                <Sparkles size={14} className="text-red-500" />
                <span className="tracking-wide uppercase">Testimonial</span>
            </div>

            {/* Rotating Image Container */}
            <div className="relative h-32">
                {/* Red Gradient Effect behind image */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[480px] h-[480px] pointer-events-none before:absolute before:inset-0 before:bg-gradient-to-b before:from-red-500/20 before:via-red-500/5 before:via-25% before:to-red-500/0 before:to-75% before:rounded-full before:-z-10">
                    <div className="h-32 mask-[linear-gradient(0deg,transparent,white_20%,white)]">

                        {testimonials.map((testimonial, index) => (
                            <Transition
                                as="div"
                                key={index}
                                show={active === index}
                                className="absolute inset-0 h-full -z-10"
                                enter="transition ease-[cubic-bezier(0.68,-0.3,0.32,1)] duration-700 order-first"
                                enterFrom="opacity-0 -rotate-[60deg]"
                                enterTo="opacity-100 rotate-0"
                                leave="transition ease-[cubic-bezier(0.68,-0.3,0.32,1)] duration-700"
                                leaveFrom="opacity-100 rotate-0"
                                leaveTo="opacity-0 rotate-[60deg]"
                                beforeEnter={() => heightFix()}
                            >
                                <Image 
                                    className="relative top-11 left-1/2 -translate-x-1/2 rounded-full border-4 border-white shadow-lg shadow-red-900/5" 
                                    src={testimonial.img} 
                                    width={56} 
                                    height={56} 
                                    alt={testimonial.name} 
                                />
                            </Transition>
                        ))}

                    </div>
                </div>
            </div>

            {/* Text Quote */}
            <div className="mb-9 transition-all duration-150 delay-300 ease-in-out">
                <div className="relative flex flex-col" ref={testimonialsRef}>

                    {testimonials.map((testimonial, index) => (
                        <Transition
                            as="div"
                            key={index}
                            show={active === index}
                            enter="transition ease-in-out duration-500 delay-200 order-first"
                            enterFrom="opacity-0 -translate-x-4"
                            enterTo="opacity-100 translate-x-0"
                            leave="transition ease-out duration-300 delay-300 absolute"
                            leaveFrom="opacity-100 translate-x-0"
                            leaveTo="opacity-0 translate-x-4"
                            beforeEnter={() => heightFix()}
                        >
                            <div className="text-2xl font-bold text-slate-900 leading-snug before:content-['\201C'] after:content-['\201D']">
                                {testimonial.quote}
                            </div>
                        </Transition>
                    ))}

                </div>
            </div>

            {/* Tab/Buttons */}
            <div className="flex flex-wrap justify-center -m-1.5">
                {testimonials.map((testimonial, index) => (
                    <button
                        key={index}
                        className={`
                            inline-flex justify-center whitespace-nowrap rounded-full px-4 py-2 m-1.5 text-xs font-medium shadow-sm border transition-all duration-200
                            ${active === index 
                                ? 'bg-red-600 border-red-600 text-white shadow-md shadow-red-600/20' 
                                : 'bg-white border-slate-200 text-slate-600 hover:bg-red-50 hover:border-red-200 hover:text-red-600'}
                        `}
                        onClick={() => { setActive(index); setAutorotate(false); }}
                    >
                        <span>{testimonial.name}</span> 
                        <span className={`mx-1 ${active === index ? 'text-red-200' : 'text-slate-300'}`}>-</span> 
                        <span className={active === index ? 'text-red-100' : 'text-slate-400'}>{testimonial.role}</span>
                    </button>
                ))}
            </div>
        </div>
    )
}