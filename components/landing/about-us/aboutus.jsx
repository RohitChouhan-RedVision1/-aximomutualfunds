"use client";
import { useEffect, useState } from 'react';
import styles from './AboutSection.module.css';
import Image from 'next/image';

export default function AboutSection() {
    const [mainData, setMainData] = useState("");
    const fetchdata = async () => {
        const data = await fetch("/api/admin/site-settings");
        if (data.ok) {
            const maindata = await data.json();
            setMainData(maindata[0])
        }
    };
    useEffect(() => { fetchdata() }, [])
    return (
        <div className={styles.aboutUs}>
            <div className="max-w-screen-xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 items-center">
                    <div>
                        <Image
                            src="/images/about-us.webp"
                            alt="About Image 2"
                            width={600}
                            height={400}
                            className='rounded-lg'
                        />
                    </div>
                    <div className={styles.aboutContentBody}>
                        <div className="section-title space-y-3">
                            <h2 className="text-anime-style-1 capitalize">about us</h2>
                            <h3 className="text-anime-style-2" data-cursor="-opaque">Trusted guidance for <span className=''>financial growth</span></h3>
                            <p data-aos="fade-up" data-aos-anchor-placement="bottom" >
                                Welcome to {mainData?.websiteName}, your trusted financial companion in India. We understand that your financial journey is more than just numbers; it&apos;s a story of dreams, aspirations, and the legacy you want to leave behind. At {mainData?.websiteName}, we are driven by the belief that everyone deserves a secure and prosperous future.
                            </p>
                            <p data-aos="fade-up" data-aos-anchor-placement="bottom" >
                                Our journey began with a simple promise: to empower every individual in India to achieve their financial goals and protect what matters most. We know that life&apos;s uncertainties can be overwhelming, but with the right guidance and support, you can navigate them successfully.
                            </p>
                            <p data-aos="fade-up" data-aos-anchor-placement="bottom" >
                                Our dedicated team of financial experts is committed to providing you with the best guidance and services tailored to your unique needs. We take pride in the relationships we&apos;ve built with our clients, and their success stories inspire us every day.
                            </p>
                            {/* <p data-aos="fade-up" data-aos-anchor-placement="bottom" >
                                In a rapidly changing world, we remain steadfast in our dedication to helping you secure your financial future. Your dreams are our top priority, and your trust is the cornerstone of our service.
                            </p> */}
                            <p data-aos="fade-up" data-aos-anchor-placement="bottom" >
                                Join us on this journey towards your financial freedom. Let&apos;s create a future that&apos;s not just financially sound but also peaceful. Together, we can turn dreams into reality.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    );
}
