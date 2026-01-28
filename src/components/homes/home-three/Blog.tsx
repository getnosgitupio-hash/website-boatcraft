import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

// import "swiper/css";

interface DataType {
   id: number;
   thumb: string;
   tag: string;
   title: string;
   date: string;
   time: string;
}

const blog_data: DataType[] = [
   {
      id: 1,
      thumb: "/assets/video/sunset.mp4",
      tag: "Sunset Cruise",
      title: "Golden Hour Magic: Sunset Moments From The Deck",
      date: "2nd Dec, 2025",
      time: ""
   },
   {
      id: 2,
      thumb: "/assets/img/blog/three-3.jpg",
      tag: "Adventure",
      title: "Kayaking Thrills & Ocean Fun With Our Adventure Guests",
      date: "14th Oct, 2025",
      time: ""
   },
   {
      id: 3,
      thumb: "/assets/video/couple.mp4",
      tag: "Couple Moments",
      title: "Romantic Evenings: Private Table Dinner By The Sea",
      date: "26th Sep, 2025",
      time: ""
   },
];

// ✅ Coral slider data ONLY
const coralSlides = [
   {
      thumb: "/assets/img/blog/underwater.jpg",
      title: "Underwater Wonders: A Glimpse Into Havelock’s Coral Life",
      date: "12th Sep, 2025",
      time: "3 Photos",
   },
   {
      thumb: "/assets/img/blog/blog-2.jpg",
      title: "Colorful Coral Reefs & Marine Life",
      date: "15th Sep, 2025",
      time: "20 Sec Watch",
   },
   {
      thumb: "/assets/img/blog/images.jpg",
      title: "Colorful Coral Reefs & Marine Life",
      date: "15th Sep, 2025",
      time: "20 Sec Watch",
   },
];

const Blog = () => {
   return (
      <div
         className="tg-blog-area tg-blog-space tg-grey-bg pt-135 p-relative z-index-1"
         style={{ paddingBottom: "34px" }} id="gallery"
      >
         <img className="tg-blog-shape" src="/assets/img/blog/shape.png" alt="shape" />
         <img className="tg-blog-shape-2" src="/assets/img/blog/shape-2.png" alt="shape" />

         <div className="container">
            <div className="row">
               <div className="col-lg-12">
                  <div className="tg-location-section-title text-center mb-30">
                     <h5
                        className="tg-section-subtitle mb-15 wow fadeInUp"
                        data-wow-delay=".3s"
                        data-wow-duration=".9s"
                     >
                        Photo & Video Gallery
                     </h5>
                     <h2
                        className="mb-15 text-capitalize wow fadeInUp"
                        data-wow-delay=".4s"
                        data-wow-duration=".9s"
                     >
                        Dive Into Our Most Beautiful Andaman Moments
                     </h2>
                     <p
                        className="text-capitalize wow fadeInUp"
                        data-wow-delay=".5s"
                        data-wow-duration=".9s"
                     >
                        A curated collection of coral views, sunset sails,
                        underwater life, and island adventures captured by our
                        crew and guests.
                     </p>
                  </div>
               </div>

               {/* ✅ CORAL SECTION – SLIDER ONLY */}
               <div
                  className="col-lg-5 wow fadeInLeft"
                  data-wow-delay=".4s"
                  data-wow-duration=".9s"
               >
                  <div className="tg-blog-item mb-25">

                     {/* ✅ IMAGE SLIDER ONLY */}
                     <div className="tg-blog-thumb fix">
                        <Swiper
                           modules={[Autoplay]}
                           autoplay={{
                              delay: 5000,
                              disableOnInteraction: false,
                           }}
                           loop={true}
                        >
                           {coralSlides.map((item, index) => (
                              <SwiperSlide key={index}>
                                 <img
                                    className="w-100"
                                    src={item.thumb}
                                    alt="coral"
                                 />
                              </SwiperSlide>
                           ))}
                        </Swiper>
                     </div>

                     {/* ✅ STATIC CONTENT (NO SLIDE) */}
                     <div className="tg-blog-content p-relative">
                        <span className="tg-blog-tag p-absolute">
                           Coral World
                        </span>

                        <h3 className="tg-blog-title">
                           <Link to="/blog-details">
                              Underwater Wonders: A Glimpse Into Havelock’s Coral Life
                           </Link>
                        </h3>

                        <div className="tg-blog-date">
                           <span className="mr-20">
                              <i className="fa-light fa-calendar"></i> 12th Sep, 2025
                           </span>
                           <span>
                              <i className="fa-regular fa-clock"></i> 3 Photos
                           </span>
                        </div>
                     </div>

                  </div>
               </div>

               {/* ✅ RIGHT SIDE BLOG LIST – UPDATED FOR VIDEO / SLIDER */}
               <div className="col-lg-7">
                  <div className="row">
                     {blog_data.map((item) => (
                        <div
                           key={item.id}
                           className="col-12 wow fadeInRight"
                           data-wow-delay=".4s"
                           data-wow-duration=".9s"
                        >
                           <div className="tg-blog-item mb-20">
                              <div className="row align-items-center">

                                 {/* LEFT SIDE MEDIA */}
                                 <div className="col-lg-5">
                                    <div className="tg-blog-thumb fix">
                                       {item.tag === "Sunset Cruise" || item.tag === "Couple Moments" ? (
                                          // ✅ Video for Sunset & Couple
                                          <video
  className="w-100"
  src={item.tag === "Sunset Cruise" ? "/assets/video/sunset.mp4" : "/assets/video/couple.mp4"}
  autoPlay
  loop
  muted
  playsInline

/>

                                       ) : item.tag === "Adventure" ? (
                                          // ✅ Slider for Adventure
                                          <Swiper
                                             modules={[Autoplay]}
                                             autoplay={{ delay: 4000, disableOnInteraction: false }}
                                             loop
                                          >
                                             {[
                                                "/assets/img/blog/three-3.jpg",
                                                "/assets/img/blog/three-5.jpg",
                                                "/assets/img/blog/three-6.jpg",
                                             ].map((img, i) => (
                                                <SwiperSlide key={i}>
                                                   <img className="w-100" src={img} alt="adventure" />
                                                </SwiperSlide>
                                             ))}
                                          </Swiper>
                                       ) : (
                                          // ✅ Default fallback image
                                          <Link to="/blog-details">
                                             <img className="w-100" src={item.thumb} alt="blog" />
                                          </Link>
                                       )}
                                    </div>
                                 </div>

                                 {/* RIGHT SIDE CONTENT (static for all) */}
                                 <div className="col-lg-7">
                                    <div className="tg-blog-contents">
                                       <span className="tg-blog-tag d-inline-block mb-10">{item.tag}</span>
                                       <h3 className="tg-blog-title title-2 mb-0">
                                          <Link to="/blog-details">{item.title}</Link>
                                       </h3>
                                       <div className="tg-blog-date">
                                          <span className="mr-20">
                                             <i className="fa-light fa-calendar"></i> {item.date}
                                          </span>
                                          {/* <span>
                                             <i className="fa-regular fa-clock"></i> {item.time}
                                          </span> */}
                                       </div>
                                    </div>
                                 </div>

                              </div>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>

            </div>
         </div>
      </div>
   );
};

export default Blog;
