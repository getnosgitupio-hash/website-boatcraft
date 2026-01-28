/* eslint-disable @typescript-eslint/no-explicit-any */
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import listing_data from "../../../data/ListingData";
import Button from "../../common/Button";

type ListingProps = {
  onOpenPopup: () => void;
};

const Listing = ({ onOpenPopup }: ListingProps) => {
  return (
    <div className="tg-listing-area tg-grey-bg pt-20 pb-210 p-relative z-index-9">

      {/* ORIGINAL BACKGROUND SHAPES */}
      <img
        className="tg-listing-shape d-none d-lg-block"
        src="/assets/img/listing/about-shape.png"
        alt=""
      />
      <img
        className="tg-listing-shape-2 d-none d-xl-block"
        src="/assets/img/listing/about-shape-2.png"
        alt=""
      />
      <img
        className="tg-listing-shape-3 d-none d-lg-block"
        src="/assets/img/listing/about-shape-3.png"
        alt=""
      />

      <div className="container position-relative py-5">

        {/* TITLE SECTION */}
        <div className="row">
          <div className="col-12">
            <div className="tg-listing-section-title text-center mb-35">
              <h5 className="tg-section-subtitle">Most Popular Packages</h5>
              <h2 className="mb-15">
                Unforgettable Semi-Submarine <br /> Experiences in Havelock
              </h2>
              <p>
                From coral viewing and luxury feasts to sunset adventures and scuba thrills,
                <br />choose the perfect island experience for your trip.
              </p>
            </div>
          </div>
        </div>

        {/* CUSTOM ARROWS */}
        <div className="slider-arrow slider-arrow-left swiper-button-prev-custom">
          <i className="fa-solid fa-arrow-left"></i>
        </div>

        <div className="slider-arrow slider-arrow-right swiper-button-next-custom">
          <i className="fa-solid fa-arrow-right"></i>
        </div>

        {/* SLIDER */}
        <Swiper
          modules={[Navigation]}
          navigation={{
            nextEl: ".swiper-button-next-custom",
            prevEl: ".swiper-button-prev-custom",
          }}
          spaceBetween={30}
          slidesPerView={3}
          grabCursor
          loop
          className="mySwiper"
          breakpoints={{
            320: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1200: { slidesPerView: 3 },
          }}
        >

          {listing_data
            .filter((item) => item.page === "home_3")
            .map((item) => (
              <SwiperSlide key={`${item.page}-${item.id}`}>
                <div className="tg-listing-card-item h-100 bin-0">

                  {/* IMAGE */}
                  <div className="tg-listing-card-thumb fix mb-15 p-relative">
                    <Link to="/tour-details">
                      <img
                        className="tg-card-border w-100"
                        src={item.thumb}
                        alt={item.title}
                      />

                      {item.tag && (
                        <span className="tg-listing-item-price-discount shape">
                          {item.tag}
                        </span>
                      )}

                      {item.featured && (
                        <span className="tg-listing-item-price-discount shape-3">
                          ⭐ {item.featured}
                        </span>
                      )}
                    </Link>
                  </div>

                  {/* CONTENT */}
                  <div className="tg-listing-card-content">
                    <h4 className="tg-listing-card-title">
                      <Link to="/tour-details">{item.title}</Link>
                    </h4>

                    {item.subtitle && (
                      <p className="tg-listing-extra fw-bold">{item.subtitle}</p>
                    )}

                    {(item.duration || item.time) && (
                      <p className="tg-listing-extra">
                        ⏱ Duration: {item.duration || item.time}
                      </p>
                    )}

                    {item.route && (
                      <p className="tg-listing-extra">
                        🛥 Route: {item.route}
                      </p>
                    )}

                    {item.location && (
                      <p className="tg-listing-extra">
                        📍Location: {item.location}
                      </p>
                    )}

                    {item.bestFor && (
                      <p className="tg-listing-extra">
                        👥 Best For: {item.bestFor}
                      </p>
                    )}

                    {item.reportingTime && (
                      <p className="tg-listing-extra">
                        🕒 {item.reportingTime}
                      </p>
                    )}

                    {item.note && (
                      <p className="tg-listing-extra">
                        ℹ️ {item.note}
                      </p>
                    )}

                    {/* {item.gold_price && (
                      <p className="tg-listing-extra">
                        📦 {item.gold_price}
                      </p>
                    )} */}


                    {item.packages && (
                      <p className="tg-listing-extra">
                        🎁 {item.packages}
                      </p>
                    )}

                    {/* COMBO DETAILS (NO PRICE HERE) */}
                    {item.combos && item.combos.length > 0 && (
                      <div className="price-bg text-black mt-2">
                        {item.combos.map((combo, index) => (
                          <div key={index} className="mb-2">
                            <p>
                              <strong className="block">{combo.name}</strong></p>
                            {combo.discount && (
                              <p>₹{combo.pricecombos} per person <small className="block">
                                {combo.discount}
                              </small></p>
                            )}
                            {combo.inclusions && (
                              <small className="block">
                                {combo.inclusions}
                              </small>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* PRICE */}
                  <div className="tg-listing-card-price d-flex align-items-end justify-content-between">

                    {/* NORMAL PRICE */}
                    {item.price && !item.combos && (
                      <div className="tg-listing-card-price-wrap price-bg d-flex align-items-center text-white">
                        <span>
                          just @ {item.delete_price && <del>₹{item.delete_price}</del>} ₹{item.price}
                        </span>
                        {/* <span>{item.price_label || "/Person"}</span> */}
                      </div>
                    )}

                    {/* COMBO PRICES (FIXED) */}
                    {item.combos && item.combos.length > 0 && (
                      <div className="tg-listing-card-price-wrap price-bg d-flex flex-column text-white p-10">
                        {item.combos.map((combo, index) => (
                          <span key={index} style={{ fontSize: "16  px", paddingBottom: "-10px" }}>
                            ₹{combo.price > 0 ? combo.price : combo.pricecombos}
                            <small className="ms-1">{combo.price_label}</small>
                          </span>
                        ))}
                      </div>
                    )}

                  </div>

                </div>
              </SwiperSlide>
            ))}
        </Swiper>

        <div className="tg-hero-btn-box text-center pt-4 wow fadeInUp" data-wow-delay=".8s" data-wow-duration="1.5s">
          <div className="tg-btn tg-btn-switch-animation">
            <Button onClick={onOpenPopup} text="LOCK IN YOUR SEMI-SUBMARINE SPOT " />
          </div>
          <p className="mt-4">80 guests max, dates fill fast, payment plans available.</p>
        </div>
      </div>
    </div>
  );
};

export default Listing;
