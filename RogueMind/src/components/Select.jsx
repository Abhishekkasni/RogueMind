import React, {forwardRef, useId} from 'react'

function Select({
    options = [],
    label,
    className = '',
    ...props
},ref) {
    const id = useId();
  return (
    <div className='w-full'>
        {label && <label 
        htmlFor={id}
        className=''>
            <Select {...props} id={id} className={`px-3 py-2 rounded-2xl bg-[#1B1F29] text-[#F2F2F2] outline-1 outline-[#2E2E2E] focus:bg-[#FF6B35] duration-200 border border-[##FF6B35] w-full ${className}`} ref={ref}>
                {options?options.map((option) => (
                    <option key={option} value={option}>
                        {option}
                    </option>
                )):null}
            </Select>
        </label>}
    </div>
  )
}

export default forwardRef(Select)