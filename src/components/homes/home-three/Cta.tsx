import { useState, useEffect, useRef } from "react";
// import { Link } from "react-router-dom";
import Button from "../../common/Button";
import VideoPopup from "../../../modals/VideoPopup";


type BannerProps = {
  onOpenPopup: () => void;
};

const Cta = ({ onOpenPopup }: BannerProps) => {
   const [isVideoOpen, setIsVideoOpen] = useState(false);
   const videoRef = useRef(null);
   const [hasError, setHasError] = useState(false);

   useEffect(() => {
      if (videoRef.current) {
         const playVideo = async () => {
            try {
               videoRef.current.muted = true;
               await videoRef.current.play();
               console.log("Video playing");
            } catch (error) {
               console.log("Autoplay failed", error);
               setHasError(true);

               videoRef.current.load();
               setTimeout(() => {
                  videoRef.current?.play().catch(() => {
                     console.log("Retry failed");
                  });
               }, 300);
            }
         };

         playVideo();
      }
   }, []);

   // Check file exists
   useEffect(() => {
      fetch("/assets/videos/enjoy.mp4")
         .then(res => {
            if (res.ok) console.log("Video file found");
            else console.log("Video file missing");
         })
         .catch(err => console.log("Error fetching video", err));
   }, []);

   return (
      <>
         <div className="tg-banner-area tg-banner-space">
            <div className="container">
               <div className="row gx-0">
                  <div className="col-lg-7">
                     <div
                        className="tg-banner-video-wrap"
                        style={{
                           height: "500px",
                           borderRadius: "0px",
                           overflow: "hidden",
                           position: "relative",
                           backgroundColor: "#000",
                        }}
                     >
                        {/* 🎬 VIDEO PLAYER */}
                        <video
                           ref={videoRef}
                           autoPlay
                           muted
                           loop
                           playsInline
                           preload="auto"
                           onError={() => setHasError(true)}
                           onLoadedData={() => console.log("Video loaded")}
                           style={{
                              width: "100%",
                              height: "100%",
                              objectFit: "cover",
                              display: hasError ? "none" : "block",
                           }}
                        >
                           {/* 👇 Corrected paths */}
                           <source src="/assets/video/enjoy.mp4" type="video/mp4" />
                           <source src="/assets/videos/enjoy.webm" type="video/webm" />
                           <source src="/assets/videos/enjoy.ogg" type="video/ogg" />
                           Your browser does not support HTML5 video.
                        </video>

                        {/* ❗Fallback if video fails */}
                        {hasError && (
                           <div
                              style={{
                                 position: "absolute",
                                 top: 0,
                                 left: 0,
                                 width: "100%",
                                 height: "100%",
                                 background: "linear-gradient(135deg,#667eea,#764ba2)",
                                 display: "flex",
                                 flexDirection: "column",
                                 alignItems: "center",
                                 justifyContent: "center",
                                 color: "white",
                                 padding: "20px",
                                 borderRadius: "0px",
                                 textAlign: "center",
                              }}
                           >
                              <h3>Amazing Travel Experience</h3>
                              <p style={{ opacity: 0.9 }}>
                                 Video failed to load. Please check connection.
                              </p>
                              <button
                                 onClick={() => {
                                    setHasError(false);
                                    videoRef.current?.load();
                                    setTimeout(() => videoRef.current?.play(), 100);
                                 }}
                                 style={{
                                    marginTop: "15px",
                                    padding: "10px 20px",
                                    background: "white",
                                    color: "#764ba2",
                                    border: "none",
                                    borderRadius: "6px",
                                    cursor: "pointer",
                                 }}
                              >
                                 Retry Video
                              </button>
                           </div>
                        )}

                     </div>
                  </div>

                  {/* Right Text Content */}
                  <div className="col-lg-5">
                     <div className="tg-banner-content p-relative z-index-1 text-center">
                        <img className="tg-banner-shape" src="/assets/img/banner/shape.png" alt="shape" />
                        <h4 className="tg-banner-subtitle mb-10" style={{ fontSize: "40px" }}>
                           Special Launch Deal
                        </h4>
                        <p className="text-white mb-25">Up to 40% Off Until 30 December</p>
                        <p className="text-white mb-25">
                           Enjoy premium semi-submarine cruises, coral viewing, lunch cruises,
                           sunset adventures & scuba combos at the lowest prices of the season.
                        </p>
                        <div className="tg-banner-btn">
                           <div className="tg-btn tg-btn-switch-animation">
                              <Button  onClick={onOpenPopup} text="Enquire Now" />
                           </div>
                           <p className="mt-10 text-white">Hurry! Limited seats at discounted rates.</p>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>

         <span className="tg-banner-transparent-bg"></span>

         <VideoPopup
            isVideoOpen={isVideoOpen}
            setIsVideoOpen={setIsVideoOpen}
            videoId="eEzD-Y97ges"
         />
      </>
   );
};

export default Cta;
