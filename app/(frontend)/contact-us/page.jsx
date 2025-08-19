
import { InputForm } from "@/components/contact-form/contactForm";
import Image from "next/image";
import styles from "./contact.module.css";;
import Link from "next/link";
import Banner from "@/components/section-banner/banner";
import { getSiteData } from "@/lib/functions";

export default async function ContactUs() {
  const siteData = await getSiteData();
  return (
    <section>
      <Banner title="Contact us" className="bg-red-600" />
      <div className={styles.pageContactUs}>
        <div className="max-w-screen-xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-x-4">
            <div className={styles.contactInfoItem}>
              <div className={styles.contactInfoImg}>
                <figure className="image-anime">
                  <Image
                    src="/images/call-us.webp"
                    alt="Contact Info"
                    width={500}
                    height={300}
                  />
                </figure>
              </div>
              <Link href={`tel:${siteData.mobile}`}>
                <div className={styles.contactInfoBody}>
                  <div className={styles.iconBox}>
                    <Image
                      src="/images/icon-phone.svg"
                      alt="Phone Icon"
                      width={50}
                      height={50}
                    />
                  </div>
                  <div className={styles.contactInfoContent}>
                    <h3>call us any time!</h3>
                    <p>{siteData?.mobile}</p>
                    <p>{siteData?.mobile2}</p>
                  </div>
                </div>
              </Link>
            </div>
            <div className={styles.contactInfoItem}>
              <div className={styles.contactInfoImg}>
                <figure className="image-anime">
                  <Image
                    src="/images/email.webp"
                    alt="Email Info"
                    width={500}
                    height={300}
                  />
                </figure>
              </div>
              <Link href={`mailto:${siteData.email}`}>
                <div className={styles.contactInfoBody}>
                  <div className={styles.iconBox}>
                    <Image
                      src="/images/icon-mail.svg"
                      alt="Mail Icon"
                      width={50}
                      height={50}
                    />
                  </div>
                  <div className={styles.contactInfoContent}>
                    <h3>send us e-mail</h3>
                    <p>{siteData?.email}</p>
                  </div>
                </div>
              </Link>
            </div>
            <div>
              <div className={styles.contactInfoItem}>
                <div className={styles.contactInfoImg}>
                  <figure className="image-anime">
                    <Image
                      src="/images/office-address.webp"
                      alt="Location Info"
                      width={500}
                      height={300}
                    />
                  </figure>
                </div>
                <a href={siteData.mapurl}>
                  <div className={styles.contactInfoBody}>
                    <div className={styles.iconBox}>
                      <Image
                        src="/images/icon-location.svg"
                        alt="Location Icon"
                        width={50}
                        height={50}
                        className="imgicon"
                      />
                    </div>
                    <div className={styles.contactInfoContent}>
                      <h3>finance office address</h3>
                      <p>{siteData?.address}</p>
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={`${styles.contactFormSection}`}>
        <div className="max-w-screen-xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 items-center">
            <div className="col-lg-6">
              <div className={styles.contactFormImg}>
                <figure className="image-anime">
                  <Image
                    src="/images/cta-box-bg.jpg"
                    alt="Contact Us"
                    width={600}
                    height={400}
                  />
                </figure>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="section-title mb-5">
                <h3 className="wow fadeInUp">contact us</h3>
                <h2 className="text-anime-style-2" data-cursor="-opaque">
                  Get in Touch{" "}
                  <span className="text-[var(--rv-primary)]">with Us</span>
                </h2>
                <p className="wow fadeInUp" data-wow-delay="0.2s">
                  Have questions or need assistance? Reach out to us today!
                  We&apos;re here to provide expert solutions and friendly
                  support.
                </p>
              </div>
              <InputForm />
            </div>
          </div>
        </div>
      </div>
      <div className={styles?.googleMap}>
        <div className={styles?.googleMapIframe}>
          <iframe
            src={siteData?.iframe}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
};
