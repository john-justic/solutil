// ...existing code from src/FrontEnd/Data/CategoriesData.js...
import appliance_repair_icon from "../assets/categories/icons/appliance_repair_icon.png";
import electrician_icon from "../assets/categories/icons/electrician_icon.png";
import plumbing_icon from "../assets/categories/icons/plumbing_icon.png";
import houseCleaning_icon from "../assets/categories/icons/houseCleaning_icon.png";
import business_icon from "../assets/categories/icons/business_icon.png";
import event_management_icon from "../assets/categories/icons/event_management_icon.png";
import makeup_artist_icon from "../assets/categories/icons/makeup_artist_icon.png";
import instructor_icon from "../assets/categories/icons/instructor_icon.png";

import appliance_repair from "../assets/categories/appliance_repair.jpg";
import electrician from "../assets/categories/electrician.jpg";
import plumbing from "../assets/categories/plumbing.jpg";
import house_cleaning from "../assets/categories/house_cleaning.jpg";
import makeup_artist from "../assets/categories/makeup_artist.jpg";
import online_instructor from "../assets/categories/online_instructor.jpg";
import event_management from "../assets/categories/event_management.jpg";
import business from "../assets/categories/business.jpg";

export const categoriesData = [
    {
        id: "appliance_repair",
        icon_img: appliance_repair_icon,
        img: appliance_repair,
        desc: 'Appliance Repair',
    },
    {
        id: "electrician",
        icon_img: electrician_icon,
        img: electrician,
        desc: 'Electrician',
    },
    {
        id: "plumbing",
        icon_img: plumbing_icon,
        img: plumbing,
        desc: 'Plumbing',
    },
    {
        id: "house_cleaning",
        icon_img: houseCleaning_icon,
        img: house_cleaning,
        desc: 'House Cleaning',
    },
]