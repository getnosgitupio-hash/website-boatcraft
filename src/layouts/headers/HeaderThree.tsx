import NavMenu from "./Menu/NavMenu"
import { Link } from "react-router-dom";
import { useState } from "react";
import Offcanvas from "./Menu/Offcanvas";
import Sidebar from "./Menu/Sidebar";
import UseSticky from "../../hooks/UseSticky";
import UserIcon from "../../svg/UserIcon";

const HeaderThree = () => {

   const { sticky } = UseSticky();
   const [offCanvas, setOffCanvas] = useState<boolean>(false);
   const [sidebar, setSidebar] = useState<boolean>(false);

   return (
      <>
         <header className="tg-header-height">
            <div className={`tg-header__area tg-header-lg-space z-index-999 tg-transparent ${sticky ? "header-sticky" : ""}`} id="header-sticky">
               <div className="container-fluid">
                  <div className="row align-items-center">
                     <div className="col-lg-8 col-6">
                        <div className="tgmenu__wrap d-flex align-items-center justify-content-center">
                           <div className="logo">
                              <Link className="logo-1" to="/"><img src="/assets/img/logo/en-1.png" alt="Logo" style={{ width: "20%", marginTop: "10px" }}/></Link>
                              <Link className="logo-2 d-none" to="/"><img src="/assets/img/logo/en-2.png" alt="Logo" style={{ width: "20%", marginTop: "10px" }} /></Link>
                           </div>
                           <nav className="tgmenu__nav tgmenu-1-space ml-60">
                              <div className="tgmenu__navbar-wrap tgmenu__main-menu d-none d-xl-flex ">
                                 <NavMenu />
                              </div>
                           </nav>
                        </div>
                     </div>
                     <div className="col-lg-4 col-6">
                        <div className="tg-menu-right-action d-flex align-items-center justify-content-center">
                           <div className="tg-header-btn ml-20 d-none d-sm-block">
                              <Link className="tg-btn-header" to="/login">
                                 <span>
                                    <UserIcon />
                                 </span>
                                 Contact us
                              </Link>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </header>
         <Offcanvas offCanvas={offCanvas} setOffCanvas={setOffCanvas} />
         <Sidebar sidebar={sidebar} setSidebar={setSidebar} />
      </>
   )
}

export default HeaderThree