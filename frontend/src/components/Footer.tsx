import React from 'react'
import Link from 'next/link'

const Footer = () => {
  return (
    <div className='w-full h-30 bg-[#181818]'>
      <div className='flex justify-between px-8 items-center'>
        <div>
          <img src="/KreaAI.png" alt="Krea Logo" className='w-20 h-20 mt-5 md:w-30 md:h-20'/>
        </div>
        <div className='flex flex-row items-center mt-10 md:mt-0'>
          <p className='text-white text-xl md:text-4xl font-bold'>curated by</p>
          <Link href="https://twitter.com/wilsonjs_" target="_blank" className='ml-4'>
            <img src="/x.svg" alt="Twitter Logo" className='w-10 h-10 md:w-20 md:h-20'/>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Footer