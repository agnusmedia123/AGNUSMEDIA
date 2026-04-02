
import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

export default function Testimonials() {
  const scrollRef = useRef(null);

  const testimonials = [
    {
      quote: `I was looking for someone who genuinely understands the industry, not just someone who edits or executes tasks, but someone who really gets the "why" behind everything we do. The strategy, the flow, the intention behind each piece of content, every move we make... and he absolutely delivered. He didn't just check boxes, he brought clarity, insight, and a level of understanding that made me feel like I wasn't explaining everything from scratch. That kind of alignment is rare, and it made all the difference.`,
      name: "Moe Abbassi",
      title: "15k Followers",
      avatar: "/Moe Abbassi.jpg",
      logo: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/testimonial-logo.svg",
      rating: 5
    },
    {
      quote: `Exceptional quality work! I absolutely love the partnership and the level of dedication they bring to every project. Their professionalism, creativity, and attention to detail are unmatched. If you're looking for a top-tier team that consistently delivers outstanding results, I highly recommend them !`,
      name: "Jatz Naran",
      title: "238k Followers",
      avatar: "/Jatz Naran.jpg",
      logo: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/testimonial-logo.svg",
      rating: 5
    },
    {
      quote: `An absolutely outstanding team to work with! Their professionalism, dedication, and expertise are truly top-notch. From start to finish, they go above and beyond to deliver exceptional results. Highly recommended for anyone looking for a reliable and highly skilled team!`,
      name: "Chris Bates",
      title: "3k Followers",
      avatar: "./Chris Bates.jpg",
      logo: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/testimonial-logo.svg",
      rating: 5
    },
    {
      quote: `I didn't realize how much momentum a podcast could build until they came in. Not just editing — they think about the content, the flow, the way it's going to be consumed. It's more than production. It's strategy.`,
      name: "Shawn Feurer",
      title: "34.4k Followers",
      avatar: "./Shawan Feurer.jpg",
      logo: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/testimonial-logo.svg",
      rating: 5
    },
    {
      quote: `What stood out was how they handled everything without needing me to follow up. I shoot, send the files, and it's done. The edits are clean, the social clips are on point, and my time's finally freed up to focus on the actual business.`,
      name: "Ben Azadi",
      title: "310k Followers",
      avatar: "./The Ben Azadi.jpg",
      logo: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/testimonial-logo.svg",
      rating: 5
    },
    {
      quote: `No back-and-forths, no missed deadlines, no excuses. They knew what to do and got it done. That's rare when you're dealing with creative work. I've already recommended them to two friends.`,
      name: "Josh Forti",
      title: "23k Followers",
      avatar: "./Josh Forti.jpg",
      logo: "https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/testimonial-logo.svg",
      rating: 5
    }
  ];

  // Duplicate testimonials for seamless loop
  const duplicatedTestimonials = [...testimonials, ...testimonials];

  return (
    <section className="py-12 sm:py-20 relative overflow-hidden w-full">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/hero-bg-curves.svg')"}}></div>
      <div className="absolute inset-0 bg-black/20"></div>
      <div className="relative w-full px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Hear What <span className="nalu-heading-gradient">They Have to Say</span>
          </h2>
        </div>

        {/* Infinite Scroll Container */}
        <div className="relative overflow-hidden pb-8">
          {/* Gradient fade edges */}
          <div className="pointer-events-none absolute top-0 left-0 h-full w-16 z-30"
            style={{background: "linear-gradient(to right, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.08) 40%, rgba(0,0,0,0.0) 100%)"}}
          />
          <div className="pointer-events-none absolute top-0 right-0 h-full w-16 z-30"
            style={{background: "linear-gradient(to left, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.08) 40%, rgba(0,0,0,0.0) 100%)"}}
          />
          
          <div
            ref={scrollRef}
            className="flex gap-6 animate-scroll"
          >
            {duplicatedTestimonials.map((testimonial, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-96 bg-white/90 backdrop-blur-sm border border-slate-200/50 rounded-2xl shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] hover:shadow-[0_35px_60px_-12px_rgba(0,0,0,0.35)] transition-all duration-300 relative z-10"
              >
                <div className="p-6 pb-4">

                  {/* Quote */}
                  <div className="relative mb-3">
                    <p className="text-slate-700 text-sm leading-relaxed">{testimonial.quote}</p>
                  </div>

                  {/* Star Rating */}
                  <div className="flex gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i}
                        className={`w-4 h-4 ${i < testimonial.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                      />
                    ))}
                  </div>

                  {/* Author */}
                  <div className="flex items-center gap-3">
                    <div className="relative w-10 h-10 rounded-full overflow-hidden">
                      <img
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 text-sm">{testimonial.name}</p>
                      <p className="text-slate-500 text-xs">{testimonial.title}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <style>{`
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-scroll {
            animation: scroll var(--scroll-duration, 10s) linear infinite;
          }
        `}</style>
      </div>
    </section>
  );
}
