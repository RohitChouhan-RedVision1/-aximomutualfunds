import Aboutus from '@/components/landing/aboutUs/aboutus'
import Banner from '@/components/landing/bannner/banner'
import Blog from '@/components/landing/blogs/blog'
import EmiCalculator from '@/components/landing/emicalculatort'
import Features from '@/components/landing/features/features'
import SubscribCard from '@/components/landing/OurClient/Index'
import Service from '@/components/landing/service/service'
import TestimonialSlider from '@/components/landing/Testimonials/testimonials'
import Tools from '@/components/landing/tools/tools'
import TrustPage from '@/components/landing/trustPage/trustpage'
import WhytoChooseUs from '@/components/landing/whytochoose/whytochoose'
import { getAddisLogos, getServiceData, getSiteData, getTestimonials } from '@/lib/functions'
import React from 'react'

const page = async () => {
  const siteData = await getSiteData();
  const services = await getServiceData();
  const testimonials = await getTestimonials();
  const amcLogos = await getAddisLogos();
  return (
    <div>
      <Banner siteData={siteData} />
      <SubscribCard amcLogos={amcLogos} />
      <Features siteData={siteData} />
      <Aboutus siteData={siteData} />
      <Service services={services} />
      <Tools />
      <EmiCalculator />
      <TestimonialSlider testimonials={testimonials} />
    </div>
  )
}

export default page
