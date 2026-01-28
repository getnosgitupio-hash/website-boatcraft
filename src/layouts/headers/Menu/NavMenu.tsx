import { Link } from "react-router-dom";
import menu_data from "../../../data/MenuData";

const NavMenu = () => {

    const handleSectionClick = (
        e: React.MouseEvent<HTMLAnchorElement>,
        link: string
    ) => {
        if (link.startsWith("#")) {
            e.preventDefault(); // 🚫 stop route change
            const id = link.replace("#", "");
            const section = document.getElementById(id);
            if (section) {
                section.scrollIntoView({ behavior: "smooth" });
            }
        }
    };

    return (
        <ul className="navigation">
            {menu_data.map((menu) => (
                <li
                    key={menu.id}
                    className={menu.has_dropdown ? "menu-item-has-children" : ""}
                >
                    {/* ✅ LINK LOOK + SECTION SCROLL */}
                    <Link
                        to={menu.link}
                        onClick={(e) => handleSectionClick(e, menu.link)}
                    >
                        {menu.title}
                    </Link>

                    {/* ✅ SUB MENU */}
                    {menu.has_dropdown && menu.sub_menus && (
                        <ul className="sub-menu">
                            {menu.sub_menus.map((sub_m, i) => (
                                <li key={i}>
                                    <Link to={sub_m.link}>{sub_m.title}</Link>
                                </li>
                            ))}
                        </ul>
                    )}
                </li>
            ))}
        </ul>
    );
};

export default NavMenu;
