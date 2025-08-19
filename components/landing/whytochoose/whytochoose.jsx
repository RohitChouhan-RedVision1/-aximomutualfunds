import Image from "next/image";
import styles from "./whytochoose.module.css";
import Link from "next/link";

const WhytoChooseUs = () => {
  return (
    <div className="bg-white py-10">
      <section className="process-section ">
        <div className={styles.autoContainer}>
          <div className="flex flex-col md:flex-row ">
            <div className="pl-0 pr-0 md:pl-4 md:pr-10 ">
              <div className="relative pl-4">
                <div className="relative ">
                  <div className="title text-[38px] text-[#282f3b] pb-[10px] font-semibold">
                  Empowering Choices: <br /> Why We Stand Out
                  </div>
                  <p className="text-[17px] text-black pb-[10px]">
                  Our commitment to excellence, customer-centric solutions,
                    <br /> and a highly skilled team ensures seamless experiences, innovative strategies,  <br /> and 24/7 support to help you succeed.
                  </p>
                </div>
              </div>
              <div className={`${styles.iconBoxAll} ${styles.styleFive} p-4 `}>
                <div className={styles.iconContent} >
                  <div className="icon">
                    <Image src="/united.svg" alt="meetus" width={50} height={50}/>
                  </div>
                  <small>01</small>
                  <div className="text_box mt-2">

                    <h2 className="text-[24px] text-[#282f3b] pb-[10px] font-semibold">Experience Team</h2>
                    <p className="text-black text-[16px] ">
                    Our team is composed of industry experts with years of hands-on experience, ensuring innovative and effective solutions tailored to your needs. We prioritize continuous learning, staying ahead of industry trends to provide the best strategies and insights. 
                    </p>
                  </div>
                  <div className={styles.hoverContent}>
                    <div className="content items-center">
                      <div className="inner items-center mt-24">
                        <p className="line-clamp-4 mb-2 text-white">
                        Our team is composed of industry experts with years of hands-on experience, ensuring innovative and effective solutions tailored to your needs. We prioritize continuous learning, staying ahead of industry trends to provide the best strategies and insights. 
                        </p>
                        <Link href="#" className="read_more text-white">
                          Read More <span className="icon-right-arrow-long " />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Second Column */}
            <div className="col-lg-6 col-md-6 col-sm-6 col-xs-12 p-4 md:pl-[30px] md:pt-[50px] ">
            <div className={`${styles.iconBoxAll} ${styles.styleFive} md:p-4 md:pb-[50px] `}>
                <div className={styles.iconContent} >
                  <div className="icon">
                  <Image src="/support.svg" alt="meetus" width={50} height={50}/>
                  </div>
                  <small className="mt-2">02</small>
                  <div className="text_box ">

                    <h2 className="text-[24px] text-[#282f3b] pb-[10px] font-semibold">Manage 1000 Cr AUM</h2>
                    <p className="text-black text-[16px] ">
                    Our experienced team efficiently manages an Asset Under Management (AUM) of ₹1000 Cr, ensuring strategic investments, risk management, and sustainable growth. With a deep understanding of financial markets, we focus on maximizing returns while maintaining stability and security. 
                    </p>
                  </div>
                  <div className={styles.hoverContent}>
                    <div className="content items-center">
                      <div className="inner items-center mt-24">
                        <p className="line-clamp-4 mb-2 text-white">
                        Our experienced team efficiently manages an Asset Under Management (AUM) of ₹1000 Cr, ensuring strategic investments, risk management, and sustainable growth. With a deep understanding of financial markets, we focus on maximizing returns while maintaining stability and security. 
                        </p>
                        <Link href="#" className="read_more text-white">
                          Read More <span className="icon-right-arrow-long" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>


              {/* Third Box */}
              <div className={`${styles.iconBoxAll} ${styles.styleFive} mt-10 md:mt-0 `}>
                <div className={styles.iconContent} >
                  <div className="icon">
                  <Image src="/idea.svg" alt="meetus" width={50} height={50}/>
                  </div>
                  <small>03</small>
                  <div className="text_box ">

                    <h2 className="text-[24px] text-[#282f3b] pb-[10px] font-semibold">20 Years of Experience</h2>
                    <p className="text-black text-[16px] ">
                    With 20 years of industry experience, we have built a strong foundation of expertise, trust, and innovation. Over the years, we have successfully navigated market shifts, evolving trends, and complex challenges, ensuring consistent growth and client satisfaction.
                    </p>
                  </div>
                  <div className={styles.hoverContent}>
                    <div className="content items-center">
                      <div className="inner items-center mt-24">
                        <p className="line-clamp-4 text-white">
                          The less water you use, the less runoff and wastewater
                          that eventually end up in the ocean.
                        </p>
                        <Link href="#" className="read_more mt-2 text-white">
                          Read More <span className="icon-right-arrow-long" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WhytoChooseUs;
