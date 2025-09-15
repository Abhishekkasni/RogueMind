import React,{forwardRef, useId} from 'react'

const Input = forwardRef(function Input({
    label,
    type="text",
    className="",
    ...props
}, ref){
    const id = useId();
    return <div className='w-full'>
                {label && <label 
                htmlFor={id} 
                className='mb-1 pl-1 inline-block'>
                {label}
                </label>}
                <input
                type={type}
                className={`px-3 py-2 rounded-2xl bg-[#1B1F29] text-[#F2F2F2] outline-1 outline-[#2E2E2E] focus:bg-[#FF6B35] duration-200 border border-[##FF6B35] w-full${className}`}
                ref={ref}
                {...props}
                id={id}
                />
            </div>
})

export default Input