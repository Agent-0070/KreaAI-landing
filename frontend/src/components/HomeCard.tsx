import React from 'react'
import Image from 'next/image'

const HomeCard = () => {
  const cards = [
    {
      title: 'Image',
      description: 'Generate images with custom\n styles in Flux .',
      iconSrc: '/gallerie.png',
      gradient: 'bg-gradient-to-br from-gray-700 via-gray-500 to-gray-600'
    },
    {
      title: 'Video',
      description: 'Generate videos with\n runaway, Luma and more.',
      iconSrc: '/video.png',
      gradient: 'bg-gradient-to-br from-yellow-200 via-yellow-300 to-yello-400'
    },
    {
      title: 'Realtime',
      description: 'Realtime AI rendering on on a canvas.',
      iconSrc: '/realtime.png',
      gradient: 'bg-gradient-to-br from-blue-400 via-blue-300 to-white'
    },
    {
      title: 'Enchancer',
      description: 'Lipscale and enchance images and videos to 22K.',
      iconSrc: '/enhancer.png',
      gradient: 'bg-gradient-to-br from-black via-black-400 to-white-400'
    },
    {
      title: 'Edit',
      description: 'Add objects,change styles or expand photos.',
      iconSrc: '/edit.png',
      gradient: 'bg-gradient-to-br from-purple-800 via-purple-900 to-purple-700'
    },
    {
      title: 'Video Lipsync',
      description: 'Lip sync any video to audio.',
      iconSrc: '/videosync.png',
      gradient: 'bg-gradient-to-br from-green-900 via-green-700 to-green-400'
    },
    {
      title: 'Motion Transfer',
      description: 'Transfer motion to images and animate characters.',
      iconSrc: '/motion.png',
      gradient: 'bg-black'
    },
    {
      title: 'Train',
      description: 'Teach Krea to replicate your style, or characters.',
      iconSrc: '/Krealogo.png',
      gradient: 'bg-gradient-to-br from-blue-400 via-green-400 to-teal-400'
    }
  ];

  return (
    <div className='mt-15'>
      {/* Header above cards */}
      <div className='flex justify-between items-center px-2 py-2'>
        <span className='text-ssm font-bold text-gray-700  '>Generate</span>
        <span className='flex items-center gap-2 text-blue-600 font-medium cursor-pointer'>
          See more
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </div>
      <div className='grid lg:grid-cols-4 md:grid-cols-3 grid-cols-1 gap-4 my-3'>
        {cards.map((card, i) => (
          <div key={i} className=' p-4'>
            <div className='flex flex-row items-center'>
              <div className={`w-[50px] h-[50px] mr-3 rounded-xl flex items-center justify-center ${card.gradient}`}>
                <Image src={card.iconSrc} alt='Icon' width={26} height={26} className='w-[24px] h-[24px] filter invert brightness-200' />
              </div>
                <div className='flex flex-col flex-1'>
                  <h2 className='text-ssm font-semibold '>{card.title}</h2>
                  <div className='flex flex-row items-center justify-between'>
                    <p className='text-gray-600 text-sm '>{card.description}</p>
                    <button className='ml-4 px-5 py-1 bg-gray-200 text-black text-sm rounded-full hover:bg-gray-300 transition'>Open</button>
                  </div>
                </div>
            </div>
          </div>
        ))}
      </div>
      {/*  below the cards */}
      <div className='flex justify-between items-center px-2 py-4'>
        <span className='text-ssm font-bold text-gray-700  '>Gallery</span>
        <div className='flex items-center gap-6 text-gray-600 font-medium cursor-pointer'>
            <div className='flex items-center gap-1 bg-gray-200 px-3 py-1 rounded-full'>
                <img src="/legal.png" alt="Gallery Icon" className='w-4 h-3'/>
                <span className='text-sm'>Legal</span>
            </div>
            <div className='flex items-center gap-1 bg-gray-200 px-3 py-1 rounded-full'>
                <img src="/princin.png" alt="Gallery Icon" className='w-4 h-3'/>
                <span className='text-sm'>Pricing</span>
            </div>
        </div>
      </div>
    </div>
  );
}

export default HomeCard