"use client"
import BlurText from '@/components/BlurText'
import React, { useEffect, useState } from 'react'
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import Card from '@/components/Card';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

type BlogType = {
  _id: number;
  title: string;
  slug: string; 
  price?: number;
  time?: number;
  description: string;
  image: string[];
  createdAt?: string;
  type?: "course" | "blog";
};

export default function Blog() {

    const [data,setData] = useState([])
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

    useEffect(() => {
         async function fetchBlogs() {
            try {

                const res = await fetch(`${baseUrl}/api/blogs`)
                const data = await res.json()
                setData(data)
            }catch(e) {
                console.log(e)
            }
         }
         fetchBlogs()
    },[baseUrl])

  return (
       <div className="h-max w-full lg:p-10 p-5" id='blogs'>
      <p className="text-cyan-500 text-lg text-center font-semibold">Blogs.</p>
      <BlurText 
        text="
        Latest Quran Learning Articles & Guides
"
        delay={200}
        animateBy="words"
        direction="top"
        className="lg:text-5xl text-4xl font-semibold lg:font-medium justify-center mt-5"
      />

    <div
        className="mt-12 grid gap-4 lg:grid-cols-3 md:grid-cols-2 grid-cols-1"
      >
        {data?.map((data:BlogType) => (
        
            <Card data={data} />
        
        ))} 

      </div>
  <Button className="py-6 px-8 mx-auto mt-12  md:w-max w-full  justify-center rounded-full bg-cyan-500 text-white hover:bg-cyan-600 flex items-center gap-2">
            <Link href="/blog" className="w-full justify-center flex items-center gap-2">
          
            Explore all blogs
          </Link>
          </Button>
    </div>
  )
}
