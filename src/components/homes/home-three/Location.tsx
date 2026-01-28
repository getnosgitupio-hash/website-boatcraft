import { Link } from "react-router-dom";
import location_data from "../../../data/LocationData";

const Location = () => {
   return (
      <div className="tg-location-area p-relative pb-40 tg-grey-bg pt-140">
         <img className="tg-location-shape d-none d-lg-block" src="/assets/img/location/shape-2.png" alt="shape" />
         <div className="container">
            <div className="row">
               <div className="col-lg-12">
                  <div className="tg-location-section-title text-center mb-30">
                     <h5 className="tg-section-subtitle mb-15 wow fadeInUp" data-wow-delay=".4s" data-wow-duration=".9s" style={{fontSize:"40px"}}>Real Traveller Stories</h5>
                     <h2 className="mb-15 text-capitalize wow fadeInUp" data-wow-delay=".5s" data-wow-duration=".9s">Hear What Guests Loved About Their <br />Semi-Submarine Experience</h2>
                     <p className="text-capitalize wow fadeInUp" data-wow-delay=".6s" data-wow-duration=".9s">From couples to families and adventure seekers, watch real travellers share how<br /> Andaman Explorers became the highlight of their Havelock trip.</p>
                  </div>
               </div>
               {location_data.filter((items) => items.page === "home_3").map((item) => (
                  <div key={item.id} className="col-lg-3 col-md-6 col-sm-6 wow fadeInUp" data-wow-delay=".3s" data-wow-duration=".9s">
                     <div className="bg-white tg-round-25 p-relative z-index-1">
                        <div className="tg-location-wrap p-relative mb-30">
                           <div className="tg-location-thumb">
                              <img className="w-100" src={item.thumb} alt="location" />
                           </div>
                           <div className="tg-location-content text-center">
                              {/* <span className="tg-location-time">{item.total} Tours</span> */}
                              <h3 className="tg-location-title mb-0 mt-10"><Link to="/map-listing">{item.title}</Link></h3>
                           </div>
                           <div className="tg-location-border one"></div>
                           <div className="tg-location-border two"></div>
                        </div>
                     </div>
                  </div>
               ))}
            </div>
         </div>
      </div>
   )
}

export default Location
