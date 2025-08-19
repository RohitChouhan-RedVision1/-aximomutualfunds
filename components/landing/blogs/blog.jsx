import React from "react";
import styles from "./blog.module.css";
import Link from "next/link";
import SectionHeading from "@/components/sectionheading";

const blogData = [
  {
    id: 1,
    title: "How Mutual Funds Help You Grow Wealth Smartly?",
    date: "October 8, 2023",
    category: "Mutual Fund",
    image: "assets/images/blog/blog-image-9.jpg",
    authorName: "Evan Thomas",
    authorImage: "assets/images/auth-1.png",
    link: "blog-single.html",
    backgroundImage: true,
  },
  {
    id: 2,
    title: "Protect Your Future with the Right Insurance Plan ?",
    date: "October 8, 2023",
    category: "Insaurance",
    image: "assets/images/blog/blog-image-8.jpg",
    authorName: "Evan Thomas",
    authorImage: "assets/images/auth-1.png",
    link: "blog-single.html",
    backgroundImage: false,
  },
  {
    id: 3,
    title: "Is Taking a Loan the Right Step Toward Your Goals ?",
    date: "October 8, 2023",
    category: "Loan",
    image: "assets/images/blog/blog-image-2.jpg",
    authorName: "Evan Thomas",
    authorImage: "assets/images/auth-1.png",
    link: "blog-single.html",
    backgroundImage: false,
  },
];

const Blog = ({ blogs }) => {
  return (
    <div className="max-w-screen-xl mx-auto lg:px-1 px-4 py-4 md:py-[60px]">
      <div id="content" className="site-content">
        <section className="blog_post_section two_column style_three">
          <SectionHeading title={"Blogs"} description={"Our Recent Blogs"} align="center" />
          <div className="mt-7">
            <div className="">
              <div className={`${styles.grid_show_case} grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 clearfix`}>
                {blogs.map((blog) => (
                  <Link href="#">
                    <div
                      key={blog.id}
                      className={`${styles.grid_box} grid-item news_box style_two _card has_images`}
                    >
                      <div
                        className={`${styles.content_box}`}
                        style={
                          blog.backgroundImage
                            ? {
                              background: `url(${blog?.image})`,
                              backgroundSize: "cover",
                              backgroundPosition: "center",
                            }
                            : {}
                        }
                      >
                        <div className={styles.overlay}></div>
                        {!blog.backgroundImage && (
                          <img
                            src={blog?.image}
                            className={`${styles?.img_fluids} w-full h-auto`}
                            alt="blog"
                          />
                        )}
                        <div className={styles.category}>
                          <a href="#" className="categories">
                            <i className="icon-folder" />
                            {blog.category}
                          </a>
                        </div>
                        <div className={styles.content_mid}>
                          <span className={styles.date_in_number}>{blog?.date}</span>
                          <h2 className="title">
                            <Link href={blog?.link} rel="bookmark">
                              {blog?.title}
                            </Link>
                          </h2>
                        </div>
                        {/* <div className={styles.auhtour_box}>
                        <img
                          alt="author"
                          src={blog.authorImage}
                          height={60}
                          width={60}
                          className="img-fluid"
                        />
                        <div className={styles.contnet_a}>
                          <p>POSTED BY</p>
                          <h4>{blog.authorName}</h4>
                        </div>
                      </div> */}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Blog;
