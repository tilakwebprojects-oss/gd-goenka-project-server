import {
  CalendarOutlined,
  SolutionOutlined,
  SettingOutlined,
  InsertRowRightOutlined,
  HomeOutlined
} from "@ant-design/icons";
import util from "../../utils/util";
import Author from "../pages/blog/Author";
import Blog from "../pages/blog/Blog";

import Contactus from "../pages/settings/ContactUs";
import Services from "../pages/service";
import Csr from "../pages/csr";

import AboutUs from "../pages/aboutus";
import Subscription from "../pages/subscription";
import Faq from "../pages/Faq";
import ChooseUs from "../pages/ChooseUs";
import SectionHeading from "../pages/Section_Heading";
import CareerCategory from '../pages/career-category'
import Career from '../pages/career'
import CareerApplication from '../pages/career-application'
import Query from '../pages/Query'
import Industry from "../pages/industry";
import Home from "../pages/home";
import course from "../pages/course";
import courseCategory from "../pages/course-category";
import Testimonials from '../pages/testimonials'
import TestimonialsVideo from '../pages/testimonils-video'
import Country from '../pages/location/Country'
import State from '../pages/location/State'
import City from '../pages/location/City'
import Center from '../pages/center'
import Program from "../pages/program";
import Meeting from "../pages/ScheduleMeeting";




const routes = [
  // { title: 'Dashboard', icon: DashboardOutlined, url: '/', component: Dashboard },
  // { title: 'User', icon: UserOutlined, url: '/user', component: User, hidden: !util.checkRightAccess('User') },
  // { title: 'Sub Admmin', icon: TeamOutlined, url: '/sub-admin', component: SubAdmin, hidden: !util.checkRightAccess('Sub Admin') },
  // { title: 'Coupon', icon: GiftOutlined, url: '/coupon', component: Coupon, hidden: !util.checkRightAccess('Coupon') },
  // { title: 'Profile', icon: SolutionOutlined, url: '/profile', component: AdminProfile, hidden: !util.checkRightAccess('Profile') },
  // { title: 'Menu Customization', icon: GoldOutlined, url: '/menu', component: Menu, hidden: !util.checkRightAccess('Menu') },
  {
    title: "All about centers",
    icon: CalendarOutlined,
    url: "/center",
    children: [
      // {
      //   title: "Country",
      //   icon: InsertRowRightOutlined,
      //   url: "/country",
      //   component: Country,
      //   hidden: !util.checkRightAccess("list-state"),
      // },
      {
        title: "State",
        icon: InsertRowRightOutlined,
        url: "/state",
        component: State,
        hidden: !util.checkRightAccess("list-state"),
      },
      {
        title: "City",
        icon: HomeOutlined,
        url: "/city",
        component: City,
        hidden: !util.checkRightAccess("list-city"),
      },
      {
        title: "Centers",
        icon: InsertRowRightOutlined,
        url: "/center",
        component: Center,
        hidden: !util.checkRightAccess("list-state"),
      },
    ].filter((v) => !v.hidden || v.children?.length),
  },

  // {
  //   title: "All About Project",
  //   icon: CalendarOutlined,
  //   url: "/type",
  //   children: [
  //     {
  //       title: "Type",
  //       icon: ArrowRightOutlined,
  //       url: "/type",
  //       component: Type,
  //     },
  //     // { title: 'Product', icon: ArrowRightOutlined, url: '/product', component: Product, hidden: !util.checkRightAccess('Products') },
  //     {
  //       title: "Project",
  //       icon: ArrowRightOutlined,
  //       url: "/project",
  //       component: Project,
  //       hidden: !util.checkRightAccess("Products"),
  //     },
  //     {
  //       title: "Amenities",
  //       icon: ArrowRightOutlined,
  //       url: "/amenties",
  //       component: Amenity,
  //       hidden: !util.checkRightAccess("Products"),
  //     },
  //     {
  //       title: "Feature-Property",
  //       icon: ArrowRightOutlined,
  //       url: "/feature",
  //       component: Feature,
  //       hidden: !util.checkRightAccess("Products"),
  //     },
  //   ],
  //   hidden: !util.checkRightAccess("All About Products"),
  // },
  {
    title: "Services",
    icon: SolutionOutlined,
    url: "/services",
    component: Services,
    hidden: !util.checkRightAccess(""),
  },

  {
    title: "Programs",
    icon: SolutionOutlined,
    url: "/program",
    component: Program,
    hidden: !util.checkRightAccess(""),
  },
  // {
  //   title: "CSR & Sustainability",
  //   icon: SolutionOutlined,
  //   url: "/csr",
  //   component: Csr,
  //   hidden: !util.checkRightAccess(""),
  // },
  // {
  //   title: "All about career",
  //   icon: CalendarOutlined,
  //   url: "/career",
  //   children: [
  //     { title: "Career", icon: SolutionOutlined, url: "/", component: Career },
  //     {
  //       title: "Career-Category",
  //       icon: SolutionOutlined,
  //       url: "/career-category",
  //       component: CareerCategory,
  //     },
  //     {
  //       title: "Career-Application",
  //       icon: SolutionOutlined,
  //       url: "/career-application",
  //       component: CareerApplication,
  //     },
  //   ],
  //   hidden: !util.checkRightAccess("All About Products"),
  // },
  // {
  //   title: "All about developers",
  //   icon: CalendarOutlined,
  //   url: "/developer",
  //   children: [
  //     {
  //       title: "Developer",
  //       icon: SolutionOutlined,
  //       url: "/",
  //       component: Developer,
  //     },
  //     {
  //       title: "Developer-Category",
  //       icon: SolutionOutlined,
  //       url: "/developer-category",
  //       component: DeveloperCategory,
  //     },
  //   ],
  //   hidden: !util.checkRightAccess("All About Products"),
  // },
  {
    title: "All about Courses",
    icon: CalendarOutlined,
    url: "/course",
    children: [
      {
        title: "Course",
        icon: SolutionOutlined,
        url: "/",
        component: course,
      },
      {
        title: "Courses Category",
        icon: SolutionOutlined,
        url: "/courses-category",
        component: courseCategory,
      },
    ],
    hidden: !util.checkRightAccess("All About Products"),
  },
  // {
  //   title: "All about banners",
  //   icon: CalendarOutlined,
  //   url: "/banner",
  //   children: [
  //     {
  //       title: "Home Banners",
  //       icon: SolutionOutlined,
  //       url: "/",
  //       component: HomeBanner,
  //     },
  //     {
  //       title: "Gold Strip",
  //       icon: SolutionOutlined,
  //       url: "/gold-strip",
  //       component: GoldStrip,
  //     },
  //   ],
  //   hidden: !util.checkRightAccess("All About Products"),
  // },

  // {
  //   title: "Applications",
  //   icon: CalendarOutlined,
  //   url: "/testimonials",
  //   children: [
  //     // {
  //     //   title: "Trust Brands",
  //     //   icon: SolutionOutlined,
  //     //   url: "/",
  //     //   component: TrustBrands,
  //     //   hidden: !util.checkRightAccess(""),
  //     // },

  //     // { title: "Team", icon: SolutionOutlined, url: "/team", component: Team },
  //     // {
  //     //   title: "About Us Page",
  //     //   icon: SolutionOutlined,
  //     //   url: "/about-us",
  //     //   component: AboutUs,
  //     // },
  //     // { title: "FAQ", icon: SolutionOutlined, url: "/faq", component: Faq },
  //   ],
  //   hidden: !util.checkRightAccess("All About Products"),
  // },
  // { title: 'Home', icon: SolutionOutlined, url: '/home-page', component: Home, hidden: !util.checkRightAccess('') },
  // { title: 'Aboutus', icon: SolutionOutlined, url: '/about-us', component: AboutUs, hidden: !util.checkRightAccess('') },
  {
    title: "Attributes",
    icon: CalendarOutlined,
    url: "/testimonials",
    children: [
      { title: 'Testimonials', icon: SolutionOutlined, url: '/testimonials', component: Testimonials, hidden: !util.checkRightAccess('') },
      // { title: 'Testimonials with video', icon: SolutionOutlined, url: '/testimonials-video', component: TestimonialsVideo, hidden: !util.checkRightAccess('') },
      // { title: 'Industry', icon: SolutionOutlined, url: '/industry', component: Industry, hidden: !util.checkRightAccess('') },

    ]
  },


  // {
  //   title: "Why Choose Us ?",
  //   icon: SolutionOutlined,
  //   url: "/choose-us",
  //   component: ChooseUs,
  // },
  // {
  //   title: "Section Headings",
  //   icon: SolutionOutlined,
  //   url: "/heading",
  //   component: SectionHeading,
  // },

  // { title: 'Developer', icon: SolutionOutlined, url: '/developer', component: Developer, },
  // { title: 'Developer-Category', icon: SolutionOutlined, url: '/developer-category', component: DeveloperCategory, },

  // { title: 'Trusted Developers', icon: ArrowRightOutlined, url: '/brandDev', component: Brand, hidden: !util.checkRightAccess('Brand') },

  // {
  //     title: 'Customization', icon: CalendarOutlined, url: '/customization', children: [
  //         { title: 'Header', icon: ArrowRightOutlined, url: '/', component: Header, hidden: !util.checkRightAccess('Header Customization') },
  //         { title: 'Homepage', icon: ArrowRightOutlined, url: '/homepage', component: Homepage, hidden: !util.checkRightAccess('Homepage Customization') },
  //     ],
  //     hidden: !util.checkRightAccess('Customization')
  // },

  // { title: 'Banner Master', icon: SolutionOutlined, url: '/banner', component: BannerMaster, hidden: !util.checkRightAccess('') },
  // {
  //     title: 'Offers', icon: CalendarOutlined, url: '/offer', children: [
  //         { title: 'Single Offers', icon: SolutionOutlined, url: '/offer', component: Offer, hidden: !util.checkRightAccess('Single Offer') },
  //         { title: 'BOGO', icon: SolutionOutlined, url: '/bogo-offer', component: BOGO, hidden: !util.checkRightAccess('BOGO') },
  //     ],
  //     hidden: !util.checkRightAccess('Banner Master')
  // },
  // { title: 'Orders', icon: SolutionOutlined, url: '/order', component: Order, hidden: !util.checkRightAccess('Orders') },

  {
    title: "Blog",
    icon: CalendarOutlined,
    url: "/blog",
    children: [
      {
        title: "Blog",
        icon: SolutionOutlined,
        url: "/",
        component: Blog,
        hidden: !util.checkRightAccess("Blogs"),
      },
      {
        title: "Author",
        icon: SolutionOutlined,
        url: "/author",
        component: Author,
        hidden: !util.checkRightAccess("Authors"),
      },
      // { title: 'Blog-Comment', icon: SolutionOutlined, url: '/blog-comment', component: BlogComment, hidden: !util.checkRightAccess('Blog Comments') },
      // {
      //   title: "Blog-Category",
      //   icon: SolutionOutlined,
      //   url: "/blog-category",
      //   component: BlogCategory,
      //   hidden: !util.checkRightAccess("Blog category"),
      // },
    ],
    hidden: !util.checkRightAccess("Blog Master"),
  },
  // {
  //   title: "Settings",
  //   icon: CalendarOutlined,
  //   url: "/setting",
  //   children: [
  //     // { title: 'Setting', icon: SolutionOutlined, url: '/', component: Setting, hidden: !util.checkRightAccess('Settings') },
  //     {
  //       title: "Contact Us",
  //       icon: SolutionOutlined,
  //       url: "/contact-us",
  //       component: Contactus,
  //       hidden: !util.checkRightAccess("Contact Us"),
  //     },
  //     // { title: 'Application', icon: SettingOutlined, url: '/application', component: Application, hidden:!util.checkRightAccess('Application') },
  //     // { title: 'Delivery Areas', icon: SettingOutlined, url: '/delivery-areas', component: DeliveryArea, hidden:!util.checkRightAccess('Delivery Area') },
  //   ],
  //   hidden: !util.checkRightAccess("Setting Master"),
  // },
  // { title: 'News Letter', icon: SettingOutlined, url: '/newslatter', component: NewsLatter, hidden: !util.checkRightAccess('News Letter') },
  {
    title: "Course Query",
    icon: SettingOutlined,
    url: "/query",
    component: Query,
    hidden: !util.checkRightAccess("User Queries"),
  },
  {
    title: "Schedule Meeting",
    icon: SettingOutlined,
    url: "/meeting",
    component: Meeting,
    hidden: !util.checkRightAccess("User Queries"),
  },
  {
    title: "Become a partners form",
    icon: SolutionOutlined,
    url: "/partners-form",
    component: Subscription,
  },
  // {
  //   title: "Enquiry",
  //   icon: SettingOutlined,
  //   url: "/enquiry",
  //   component: Enquiry,
  //   hidden: !util.checkRightAccess("User Queries"),
  // },
  // { title: 'FAQ', icon: QuestionCircleOutlined, url: '/faq', component: FAQ, hidden: !util.checkRightAccess('FAQ') },
  // { title: 'Feedbacks', icon: CoffeeOutlined, url: '/feedback', component: Feedback, hidden: !util.checkRightAccess('Feedbacks') },
].filter((v) => !v.hidden || v.children?.length);

export default routes;
