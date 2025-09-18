'use client'
import React from 'react'
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { FaAngleLeft } from "react-icons/fa6";
import { FaAngleRight } from "react-icons/fa6";

interface CarouselCardProps {
  id: number
  src: string
  alt: string
  title: string
  descHeader: string
  description: string
  link: string
  linkText: string
}

const CarouselCard = () => {
  const images: CarouselCardProps[] = [
    {
      id: 1,
      src: '/heroFour.webp',
      alt: 'WAN 2.2',
      title: 'WAN 2.2',
      descHeader: 'WAN 2.2 image generation',
      description: 'Generation complex image with the brand new and powerful\n WAN 2.2 model Expectational prompt adherence and ultra-realistic texture.',
      link: '#wan',
      linkText: 'Try WAN 2.2'
    },
    {
      id: 2,
      src: '/heroFive.webp',
      alt: 'FLUX.1 Krea',
      title: 'Open Source',
      descHeader: 'FLUX.1 Krea',
       description: 'We\'re making the weights to our FLUX1.krea model open-source,\n Download and run our model weights, orgenerate\n with it in krea image generation.',
      link: '#flux',
      linkText: 'Try FLUX.1'
    },
    {
      id: 3,
      src: '/heroThree.webp',
      alt: 'WAN 2.2',
      title: 'WAN 2.2',
     descHeader: 'WAN 2.2 image generation',
      description: 'Generation complex image with the brand new and powerful\n WAN 2.2 model Expectational prompt adherence and ultra-realistic texture.',
      link: '#wan',
      linkText: 'Try WAN 2.2'
    },
    {
      id: 4,
      src: '/heroTwo.webp',
      alt: 'FLUX.1 Krea',
      title: 'Open Source',
       descHeader: 'FLUX.1 Krea',
       description: 'We\'re making the weights to our FLUX1.krea model open-source,\n Download and run our model weights, orgenerate\n with it in krea image generation.',
      link: '#flux',
      linkText: 'Try FLUX.1'
    },
    {
      id: 5,
      src: '/heroOne.webp',
      alt: 'WAN 2.2',
      title: 'WAN 2.2',
      descHeader: 'WAN 2.2 image generation',
      description: 'Generation complex image with the brand new and powerful\n WAN 2.2 model Expectational prompt adherence and ultra-realistic texture.',
      link: '#wan',
      linkText: 'Try WAN 2.2'
    },
    {
      id: 6,
      src: '/heroSix.webp',
      alt: 'FLUX.1 Krea',
      title: 'Open source',
      descHeader: 'FLUX.1 Krea',
      description: 'We\'re making the weights to our FLUX1.krea model open-source,\n Download and run our model weights, orgenerate\n with it in krea image generation.',
      link: '#flux',
      linkText: 'Try FLUX.1'
    },
  ]

  return (
    <>
      <div className="relative w-full max-w-8xl mx-auto pt-[2em]">
        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={40}
          slidesPerView={2}
          loop={false}
          grabCursor={true}
          pagination={{
            el: '.custom-pagination',
            clickable: true,
          }}
          navigation={{
            nextEl: '.custom-next',
            prevEl: '.custom-prev',
          }}
          className="rounded-lg overflow-hidden"
          breakpoints={{
              0: { slidesPerView: 1, spaceBetween: 20 },
              640: { slidesPerView: 1, spaceBetween: 20 },
              768: { slidesPerView: 2, spaceBetween: 40 },
              1024: { slidesPerView: 2, spaceBetween: 50 },
            }}
        >
          {images.map((image) => (
            <SwiperSlide key={image.id}>
              <div className="w-full h-full flex items-center lg:justify-center bg-black-600 relative ">
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={2000}
                  height={900}
                  className="lg:object-cover object-cover lg:object-bottom rounded-3xl w-[2000px] h-[420px]"
                />
                {/* Centered H1 text */}
                <h1
                  className="absolute text-white text-5xl font-semibold drop-shadow-lg
                    left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center
                    sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:text-center
                    left-6 top-35 translate-x-0 translate-y-0 text-left
                    sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:text-center"
                  style={{}}
                >
                  {image.title}
                </h1>
                {/* Bottom bar with header, <p>, and <a> */}
                <div className="absolute bottom-0 left-0 w-full flex flex-col sm:flex-row sm:justify-between sm:items-end px-8 pb-6 gap-4">
                  <div>
                    <h3 className="text-white text-xl font-semibold mb-1">{image.descHeader}</h3>
                    <p className="text-white text-sm">
                      {image.description.split('\n').map((line, idx) => (
                        <React.Fragment key={idx}>
                          {line}
                          <br />
                        </React.Fragment>
                      ))}
                    </p>
                  </div>
                  <a href={image.link} className="text-black  text-ssm font-semibold bg-white rounded-full py-2.5 px-8">{image.linkText}</a>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Navigation Buttons */}
        <div className="absolute pt-[1em] right-4 z-10 flex gap-2">
          <button 
          className="custom-prev text-black/60 bg-slate-100 px-3 py-1 rounded-full hover:bg-black hover:text-white w-8 h-8 flex items-center justify-center">
          <FaAngleLeft size={10}/>
          </button>
          <button className="custom-next text-black/60 bg-slate-100 px-3 py-1 rounded-full hover:bg-black hover:text-white w-8 h-8 flex items-center justify-center">
          <FaAngleRight size={10}/>
          </button>
        </div>
      </div>

      {/* Centered Pagination Dots Below Carousel */}
      <div className="custom-pagination flex justify-center items-center mt-8 gap-2 w-full" />
    </>
  )
}

export default CarouselCard
