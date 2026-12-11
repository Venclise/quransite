'use client'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import BlurText from '@/components/BlurText';
import { AUDIENCE_CARDS } from '@/lib/constants';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { div } from 'motion/react-client';

export default function Age({ country }: { country: string }) {
  return (
    <div className="w-full lg:min-h-screen lg:p-20">
        <p className="text-cyan-500 text-lg text-center font-semibold">Every Age.</p>
      <div className="flex flex-col gap-4">
        <BlurText
          text={`Online Quran Classes in the ${country} for every age`}
          delay={100}
          animateBy="words"
          direction="top"
          className="text-2xl secondary max-w-md lg:text-4xl font-semibold justify-center lg:justify-start"
        />
        <BlurText
          text={`Whether you're starting for yourself, for your child, or later in life, learn the Quran online with certified 1-on-1 tutors. Start from your own level, with a free 3-day trial and no card needed.`}
          delay={20}
          animateBy="words"
          direction="top"
          className="text-2xl secondary max-w-md lg:text-sm font-medium justify-center lg:justify-start"
        />
      </div>

      <Swiper
        spaceBetween={10}
        slidesPerView={1.1}
        breakpoints={{
          640: {
            slidesPerView: 2.2,
          },
          1024: {
            slidesPerView: 3,
          },
        }}
        onSlideChange={() => console.log('slide change')}
        onSwiper={(swiper) => console.log(swiper)}
      >
        {AUDIENCE_CARDS.map((card) => {
          return (
            


            <SwiperSlide
              key={card.id}
              className={`mt-5 !flex flex-col gap-2  !h-[300px] rounded-2xl p-7 ${
                card.highlighted ? 'bg-cyan-500' : 'bg-neutral-100'
              }`}
            >
              <div className="flex flex-col gap-3">
                {card.badge && (
                  <p className="bg-white w-max text-xs p-2 rounded-full font-semibold">
                    {card.badge}
                  </p>
                )}
                <h2
                  className={`${
                    card.highlighted ? 'text-white' : 'text-black'
                  } font-semibold text-2xl`}
                >
                  {`${card.heading} in ${country}`}
                </h2>

                <p
                  className={`${
                    card.highlighted ? 'text-white' : 'text-black'
                  } text-sm`}
                >
                  {card.desc}
                </p>
              </div>

              <Button className="bg-white w-full mt-auto rounded-full hover:bg-gray-100 cursor-pointer py-6 px-5 text-neutral-800">
                <Link
                  href="/course"
                  className="w-full flex items-center justify-center gap-2"
                >
                  Book a free class now
                </Link>
              </Button>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
}