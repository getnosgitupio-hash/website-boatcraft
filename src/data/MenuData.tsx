
interface MenuItem {
    id: number;
    title: string;
    link: string;
    has_dropdown: boolean;
    sub_menus?: {
        link: string;
        title: string;
    }[];
}

const menu_data: MenuItem[] = [
    {
        id: 1,
        title: "Home",
        link: "",
        has_dropdown: false,
        
    },
    {
        id: 2,
        title: "Gallery",
        link: "#gallery",
        has_dropdown: false,
       
    },
    
    {
        id: 5,
        has_dropdown: false,
        title: "Contact",
        link: "#contact",
    },
];

export default menu_data;