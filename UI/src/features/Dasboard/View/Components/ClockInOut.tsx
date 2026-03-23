import React from 'react'

export const ClockInOut = () => {
    // const Punch = () => {

    // }
  return (
    <div className='mr-6'>
         <div className="text-gray-400 flex w-full justify-end items-center">
          <div>
            <p className="text-[10px] font-[Rubik] font-medium">Clockin</p>
            <input
              type="text"
              placeholder="11:30:05"
              className="w-15 h-6 placeholder-gray-300 focus:outline-none text-[10px] text-white font-medium font-[Rubik] border border-white/50 rounded-xs text-center"
            />
          </div>

          <div className="ml-3">
            <p className="text-[10px] font-[Rubik] font-medium">Clockout</p>
            <input
              type="text"
              placeholder="05:23:45"
              className="w-15 h-6 placeholder-gray-400 focus:outline-none text-[10px] text-white font-medium font-[Rubik] border border-white/50 rounded-xs text-center"
            />
          </div>

        </div>
    </div>
  )
}
