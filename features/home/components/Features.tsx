import React from 'react'

const Features = () => {
    return (
        <section
            aria-labelledby="features"
            className="relative overflow-hidden px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24"
        >
            <div className='max-w-7xl mx-auto flex-col gap-3 w-full items-center justify-center text-center '>
                <div className='flex items-center justify-center'>
                    <div className='inline-flex gap-2 items-center justify-center px-sm py-2 b bg-card/80  ring ring-primary/45 rounded-full mx-auto '>
                        <span className='bg-success size-2 rounded-full'></span>
                        <span className=' text-sm font-semibold tracking-tight font-sans'>
                            Built for real-time flow
                        </span>
                    </div>
                </div>
                <h2 className='text-primary '>Thoughtful tools for <span className="bg-linear-to-r from-primary to-accent-foreground bg-clip-text text-transparent">calmer</span> conversations.</h2>
                <p className='text-accent-foreground/40' >Every feature is tuned to keep your team synchronized without notification fatigue or visual clutter.</p>

                {/* bento grid */}
                <div className='grid grid-cols-1 lg:grid-cols-12 gap-3 '>
                    <div className='col-span-7 bg-card rounded-3xl text-start p-sm md:p-md lg:p-lg '>
                        <h3>Sub-second Realtime Channels</h3>
                        <p className='text-sm text-muted-foreground/40 '>Messages sync across every connected browser via Supabase Realtime broadcasts—no manual refreshes, no stale threads.</p>
                    </div>
                    <div className="col-span-5 bg-card rounded-3xl">
                        x
                    </div>
                    <div className='col-span-5 bg-card rounded-3xl '>
                        x
                    </div>
                    <div className="col-span-7 bg-card rounded-3xl">
                        x
                    </div>

                </div>
            </div>
        </section>
    )
}

export default Features