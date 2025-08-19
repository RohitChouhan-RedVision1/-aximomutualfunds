import React from 'react'

function SectionHeading({ maintitle, title, description, align = "start", varient = "light" }) {
    return (
        <div className={`mb-5 ${align !== 'start' ? 'text-center' : 'text-start'}`}>
            <h5 className={`${varient !== 'light' ? 'text-[var(--rv-white)]' : 'text-[var(--rv-primary)]'} uppercase tracking-widest`}>
                {title}
            </h5>
            <h2 className={`my-2 font-bold ${varient !== 'light' ? 'text-[var(--rv-white)]' : 'text-[var(--rv-primary'} text-3xl sm:text-4xl`}>
                <span>{description} </span>
                {/* <span className="text-purple-600">{secondPart}</span> */}
            </h2>
        </div>
    )
}

export default SectionHeading;
