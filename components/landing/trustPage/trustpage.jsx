import React from "react";
import styles from './trust.module.css'; // Import the CSS module
import { FaCheck } from "react-icons/fa";
const TrustPage = () => {
  return (
    <div className="container mx-auto py-10">
      <section className="content-section p-4  lg:pl-[100px] lg:pr-[100px] md:pl-[15px] md:pr-[15px]">
        <div className="inner_section bg-[#f0f3f9] rounded-2xl">
          <div className="flex flex-col md:flex-row pl-0 pr-0 lg:pl-[100px]  md:pl-[15px] md:pr-[15px]">
            <div className="pl-4 pr-0 lg:pr-[100px] md:pl-[15px] md:pr-[15px]">
              <div className="relative pt-[30px]">
                <div className="title_sections left">
                  <div className={styles.beforeTitle}>Leading</div> {/* Apply the class from the module */}
                  <div className="title text-[38px] text-[#282f3b] pb-2.5">Effective Solutions</div>
                  <p className="text-[17px] text-[#282f3b] pb-2.5">
                    We work with your company to identify position requirements,
                    implement recruitment programs, and initiate employee
                    assessments that maximize recruitment efforts.
                  </p>
                </div>
              </div>
              <div className="relative pb-5">
                <ul className={styles.listInline}> {/* Apply the class from the module */}
                  <li className="list_items mb-3">
                    <small className="flex justify-start">
                      <span className={styles.iconBx}> {/* Apply the class from the module */}
                          <FaCheck  className={styles.iconBxIcon}/>
                      </span>
                      <a className={styles.navLink} href="#"> {/* Apply the class from the module */}
                        We’re here to help you step up your HR management, not
                        to step on your HR department’s toes.
                      </a>
                    </small>
                  </li>
                  <li className="list_items mb-3">
                    <small className="flex justify-start">
                      <span className={styles.iconBx}> {/* Apply the class from the module */}
                      <FaCheck  className={styles.iconBxIcon}/>
                      </span>
                      <a className={styles.navLink} href="#"> {/* Apply the class from the module */}
                        We’re here to help you step up your HR management, not
                        to step on your HR department’s toes.
                      </a>
                    </small>
                  </li>
                  <li className="list_items mb-3">
                    <small className="flex justify-start">
                      <span className={styles.iconBx}> {/* Apply the class from the module */}
                      <FaCheck  className={styles.iconBxIcon}/>
                      </span>
                      <a className={styles.navLink} href="#"> {/* Apply the class from the module */}
                        We’re here to help you step up your HR management, not
                        to step on your HR department’s toes.
                      </a>
                    </small>
                  </li>
                  <li className="list_items">
                    <small className="flex justify-start">
                      <span className={styles.iconBx}> {/* Apply the class from the module */}
                      <FaCheck  className={styles.iconBxIcon}/>
                      </span>
                      <a className={styles.navLink} href="#"> {/* Apply the class from the module */}
                        We’re here to help you step up your HR management, not
                        to step on your HR department’s toes.
                      </a>
                    </small>
                  </li>
                  <li className="list_items">
                    <small className="flex justify-start">
                      <span className={styles.iconBx}> {/* Apply the class from the module */}
                      <FaCheck  className={styles.iconBxIcon}/>
                      </span>
                      <a className={styles.navLink} href="#"> {/* Apply the class from the module */}
                        We’re here to help you step up your HR management, not
                        to step on your HR department’s toes.
                      </a>
                    </small>
                  </li>
                  {/* Repeat the above li for the rest of the items */}
                </ul>
              </div>
              <div className="relative pb-7">
                <a href="#" className={`${styles.themeBtnOne} ${styles.themeBtnOneHover}`}>
                  Contact us
                </a>
              </div>
            </div>
            <div
              className="pd-0 overflow-hidden w-full object-contain rounded-2xl"
              style={{ background: "url(/about-11.jpg)" }}
            ></div>
          </div>
          <div className="flex flex-col md:flex-row pb-[60px]">
            <div className="pl-3.5 pr-3.5 w-[60%] md:w-[80%]" />
            <div className="pl-3.5 pr-3.5">
              <div className="flex flex-col md:flex-row">
                <div className="pl-3.5 pr-3.5" />
                <div
                  className="rounded-2xl bg-[#282f3b] mt-0 lg:mt-[-100px] mr:mt-0 pt-[50px] pl-70px] pr-[50px] pb-5"
                  style={{
                    backgroundImage: "url(/assets/images/pannern-n3.png)!important",
                  }}
                >
                  <div className="relative">
                    <div className="relative">
                      <div className="text-[16px] p-2.5">831,435+</div>
                      <p className="color_white p-2.5 text-white">
                        Trusted, Happy &amp; Satisfied Businesses
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-lg-24 md:w-[50%] w-[80%]" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TrustPage;
