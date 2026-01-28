import { Link } from "react-router-dom";

const FooterThree = () => {
   return (
      <>
         <footer>
            <div className="tg-footer-area tg-footer-space include-bg" style={{ backgroundImage: `url(/assets/img/footer/footer.jpg)` }} id="contact">
               <div className="container">
                  <div className="tg-footer-top mb-40">
                     <div className="row">
                        <div className="col-xl-4 col-lg-4 col-md-6 col-sm-6">
                           <div className="tg-footer-widget mb-40">
                              <div className="tg-footer-logo mb-20">
                                 <Link to="/"><img src="/assets/img/logo/en-1.png" alt="" style={{width:"100px"}}/></Link>
                              </div>
                              <p className="mb-20">Andaman Explorers
Premium semi-submarine experiences in the heart of Havelock</p>
                              <div className="tg-footer-social">
                                 <Link to="https://www.facebook.com/andamanpackages"><i className="fa-brands fa-facebook-f"></i></Link>
                                 <Link to="https://www.instagram.com/andamanpackages"><i className="fa-brands fa-instagram"></i></Link>
                                 <Link to="https://www.youtube.com/@AndamanPackages"><i className="fa-brands fa-youtube"></i></Link>
                              </div>
                           </div>
                        </div>
                        
                        <div className="col-xl-4 col-lg-4 col-md-6 col-sm-6">
                           <div className="tg-footer-widget tg-footer-link mb-40">
                              <h3 className="tg-footer-widget-title mb-25">Quick Links</h3>
                              <ul>
                                 <li><Link to="/">Home</Link></li>
                                 <li><Link to="/gallery">Gallery</Link></li>
                                 <li><Link to="/contact">Contact Us</Link></li>
                              </ul>
                           </div>
                        </div>
                        
                        <div className="col-xl-4 col-lg-4 col-md-6 col-sm-6">
                           <div className="tg-footer-widget tg-footer-info mb-40">
                              <h3 className="tg-footer-widget-title mb-25">Information</h3>
                              <ul>
                                 <li>
                                    <div className="d-flex">
                                       <span className="mr-15">
                                          <svg width="20" height="24" viewBox="0 0 20 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                             <path d="M19.0013 10.0608C19.0013 16.8486 10.3346 22.6668 10.3346 22.6668C10.3346 22.6668 1.66797 16.8486 1.66797 10.0608C1.66797 7.74615 2.58106 5.52634 4.20638 3.88965C5.83169 2.25297 8.03609 1.3335 10.3346 1.3335C12.6332 1.3335 14.8376 2.25297 16.4629 3.88965C18.0882 5.52634 19.0013 7.74615 19.0013 10.0608Z" stroke="white" strokeWidth="1.73333" strokeLinecap="round" strokeLinejoin="round" />
                                             <path d="M10.3346 12.9699C11.9301 12.9699 13.2235 11.6674 13.2235 10.0608C13.2235 8.45412 11.9301 7.15168 10.3346 7.15168C8.73915 7.15168 7.44575 8.45412 7.44575 10.0608C7.44575 11.6674 8.73915 12.9699 10.3346 12.9699Z" stroke="white" strokeWidth="1.73333" strokeLinecap="round" strokeLinejoin="round" />
                                          </svg>
                                       </span>
                                       No 1, Havelock Jetty, Semisubmarine Cruise, behind barefoot bar and brasserie, Andaman & Nicobar Islands 744211
                                    </div>
                                 </li>
                                 <li>
                                    <Link className="d-flex" to="tel:+919175980011">
                                       <span className="mr-15">
                                          <i className="fa-sharp text-white fa-solid fa-phone"></i>
                                       </span>
+91 9175980011                                    </Link>
                                 </li>
                                 <li>
                                    <div className="d-flex">
                                       <span className="mr-15">
                                     <svg 
  width="24" 
  height="24" 
  viewBox="0 0 24 24" 
  fill="none" 
  xmlns="http://www.w3.org/2000/svg"
>
  <path 
    d="M3 5H21C21.5523 5 22 5.44772 22 6V18C22 18.5523 21.5523 19 21 19H3C2.44772 19 2 18.5523 2 18V6C2 5.44772 2.44772 5 3 5Z" 
    stroke="white" 
    strokeWidth="1.6" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  />
  <path 
    d="M3.5 6L12 12L20.5 6" 
    stroke="white" 
    strokeWidth="1.6" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  />
</svg>

                                       </span>
                                       <Link to="mailto:contact@andamanexplorers.com" className="mb-0">
contact@andamanexplorers.com</Link>
                                    </div>
                                 </li>
                              </ul>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
               <div className="tg-footer-copyright text-center">
                  <span>
                     Copyright <Link to="#">@ANDAMAN EXPLORERS</Link> | All Right Reserved
                  </span>
               </div>
            </div>
         </footer>
      </>
   )
}

export default FooterThree