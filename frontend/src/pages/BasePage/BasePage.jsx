/**
 * Created by - Ashish Dewangan on 08-07-2024
 * Reason - Created a page where content will change when we change the route
 */

import basePageStyle from "./BasePage.module.css";
import { useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Home from "../Home/Home";
// import Login from "../Login/Login";
// import Signup from "../Signup/Signup";
import ResearchAndDevelopment from "../Infrastructure/R&D/ResearchAndDevelopment";
import AboutUs from "../CompanyProfile/AboutUs/AboutUs";
import SearchProductDetail from "../ProductDetails/SearchProductDetail";
import Events from "../Events/Events";
import MissionVision from "../CompanyProfile/MissionVision/MissionVision";
import WhyUs from "../CompanyProfile/WhyUs/WhyUs";
import RequestCallback from "../RequestCallback/RequestCallback";
import Blog from "../Blog/Blog";
import BlogDetailed from "../Blog/BlogDetailed";
import Gallery from "../Gallery/Gallery";
import ContactUs from "../ContactUs/ContactUs";
import Certificates from "../Certificates/Certificates";
import PrivacyPolicy from "../PrivacyPolicy/PrivacyPolicy";
import TermsAndConditions from "../TermsAndConditions/TermsAndConditions";
// import RequestCallbackButton from "../../components/Buttons/RequestCallbackButton/RequestCallbackButton";
import SocialIcons from "../../components/SocialIcons/SocialIcons";
import PopupEvent from "../Events/PopupEvent";
import { useEffect } from "react";
import Vision from "../About/AboutCollege/Vision/Vision";
import Mission from "../About/AboutCollege/Mission/Mission";
import Objective from "../About/AboutCollege/Objective/Objective";
import CoreValue from "../About/AboutCollege/CoreValue/CoreValue";
import Campus from "../About/Facilities/Campus/Campus";
import Canteen from "../About/Facilities/Canteen/Canteen";
import SeminarHall from "../About/Facilities/SeminarHall/SeminarHall";
import Sports from "../About/Facilities/Sports/Sports";
import AdministrativeStaff from "../About/AdministrativeStaff/AdministrativeStaff";
import Management from "../About/Management/Management";
import OtherStaffMembers from "../About/OtherStaffMembers/OtherStaffMembers";
import PrincipalDesk from "../About/PrincipalDesk/PrincipalDesk";
import AcademicsManagement from "../Academics/Faculty/AcademicsManagement/AcademicsManagement";
import Commerce from "../Academics/Faculty/Commerce/Commerce";
import Communication from "../Academics/Faculty/Communication/Communication";
import Computers from "../Academics/Faculty/Computers/Computers";
import Education from "../Academics/Faculty/Education/Education";
import AdmissionProcess from "../Academics/AdmissionProcess/AdmissionProcess";
import CoursesOffered from "../Academics/CoursesOffered/CoursesOffered";
import RulesAndRegulations from "../Academics/RulesAndRegulations/RulesAndRegulations";
import WalkinAdvertisements from "../Recruitment/WalkinAdvertisements/WalkinAdvertisements";
import Strategies from "../IQAC/Strategies/Strategies";
import IndependenceDayAndRepublicDay from "../Events_Activity/IndependenceDayAndRepublicDay/IndependenceDayAndRepublicDay";
import NCTEPortal from "../NCTE_Portal/NCTEPortal/NCTEPortal";
import AntiRagging from "../Cells/AntiRagging/AntiRagging";
import UnderSection28 from "../Recruitment/UnderSection28/UnderSection28";
import UnderSection6 from "../Recruitment/UnderSection6/UnderSection6";
import CampusPlacement from "../Recruitment/CampusPlacement/CampusPlacement";
import CompositionOfIQAC from "../IQAC/CompositionOfIQAC/CompositionOfIQAC";
import MinutesOfMeetings from "../IQAC/MinutesOfMeetings/MinutesOfMeetings";
import ActionTakenReports from "../IQAC/ActionTakenReports/ActionTakenReports";
import SSRAndIQAC from "../IQAC/SSRAndIQAC/SSRAndIQAC";
import WelcomeAndFarewell from "../Events_Activity/WelcomeAndFarewell/WelcomeAndFarewell";
import JazzDays from "../Events_Activity/JazzDays/JazzDays";
import SportsActivities from "../Events_Activity/SportsActivities/SportsActivities";
import AnnualDay from "../Events_Activity/AnnualDay/AnnualDay";
import TripAndPicnic from "../Events_Activity/TripAndPicnic/TripAndPicnic";
import SeminarAndWorkshop from "../Events_Activity/SeminarAndWorkshop/SeminarAndWorkshop";
import ExtensionActivities from "../Events_Activity/ExtensionActivities/ExtensionActivities";
import Miscellaneous from "../Events_Activity/Miscellaneous/Miscellaneous";
import AntiSexualHarrasment from "../Cells/AntiSexualHarrasment/AntiSexualHarrasment";
import CareerGuidencePlacement from "../Cells/CareerGuidencePlacement/CareerGuidencePlacement";
import Research from "../Cells/Research/Research";
import ScienceClub from "../Cells/ScienceClub/ScienceClub";
import CommunityServiceLab from "../Cells/CommunityServiceLab/CommunityServiceLab";
import CulturalCommunities from "../Cells/CulturalCommunities/CulturalCommunities";
import Discipline from "../Cells/Discipline/Discipline";
import EcoClub from "../Cells/EcoClub/EcoClub";
import FeedBackCell from "../Cells/FeedBackCell/FeedBackCell";
import UGCCell from "../Cells/UGCCell/UGCCell";
import CompositionOfCell from "../Cells/CompositionOfCell/CompositionOfCell";
import AcademicCalendar from "../Academics/AcademicCalendar/AcademicCalendar";
import AlumniAssociation from "../Others/Alumni/AlumniAssociation/AlumniAssociation";
import ImportantLinks from "../Others/ImportantLinks/ImportantLinks";
import StudentUnion from "../Others/StudentUnion/StudentUnion";
import AlumniRegistration from "../Others/Alumni/AlumniRegistration/AlumniRegistration";
import AdmissionEnquiryForm from "../Academics/AdmissionEnquiryForm/AdmissionEnquiryForm";
import LibraryEvents from "../Library/LibraryEvents/LibraryEvents";
import Gravience from "../Cells/Gravience/Gravience";
import WomenCell from "../Cells/WomenCell/WomenCell";
import NSS from "../Cells/NSS/NSS";
import Placement from "../Cells/Placement/Placement";
import Scholarship from "../Cells/Scholarship/Scholarship";
import ArtAndCraft from "../LabResourceCenter/ArtAndCraft/ArtAndCraft";
import CurriculumDevelopment from "../LabResourceCenter/CurriculumDevelopment/CurriculumDevelopment";
import Music from "../LabResourceCenter/Music/Music";
import SportsClub from "../LabResourceCenter/SportClub/SportClub";
import MiscellaneousDetail from "../Events_Activity/Miscellaneous/MiscellaneousDetail";
import ManagementGallery from "../Gallery/ManagementGallery";

const BasePage = () => {
  const location = useLocation();
  const [currentPath, setCurrentPath] = useState("");

  useEffect(() => {
    setCurrentPath(location.pathname);
  }, [location.pathname]);
  return (
    <div
      className={`${basePageStyle.pageFrame}`}
      style={currentPath.endsWith("/") ? { backgroundImage: "none" } : {}}>
      <div className={`${basePageStyle.pageContainer}`}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/academic"
            element={<ResearchAndDevelopment />}
          />
          <Route path="/about/about_us" element={<AboutUs />} />
          <Route
            path="/search-product-details"
            element={<SearchProductDetail />}
          />
          <Route path="/events" element={<Events />} />
          <Route
            path="/about/mission-vision"
            element={<MissionVision />}
          />
          <Route path="/about/objective" element={<WhyUs />} />
          <Route path="/news" element={<Blog />} />
          <Route path="/news_detailed" element={<BlogDetailed />} />
          <Route path="/student_gallery" element={<Gallery />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/certificates" element={<Certificates />} />
          <Route path="/request-callback" element={<RequestCallback />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route
            path="/terms-and-conditions"
            element={<TermsAndConditions />}
          />
          <Route path="/event" element={<PopupEvent />} />
          {/**
            * Added by - Ashlekh on 15-03-2025
            * Reason - To add page 
            */}
          <Route path="/about_college/vision" element={<Vision />} />
          <Route path="/about_college/mission" element={<Mission />} />
          <Route path="/about_college/objectives" element={<Objective />} />
          <Route path="/about_college/core_values" element={<CoreValue />} />
          <Route path="/facilities/the_campus" element={<Campus />} />
          <Route path="/facilities/seminar_hall" element={<SeminarHall />} />
          <Route path="/facilities/canteen" element={<Canteen />} />
          <Route path="/facilities/sports" element={<Sports />} />
          <Route path="/principal_desk" element={<PrincipalDesk />} />
          <Route path="/admin_staff" element={<AdministrativeStaff />} />
          <Route path="/management" element={<Management />} />
          <Route path="/other_staff" element={<OtherStaffMembers />} />
            {/**
              * End of code - Ashlekh on 15-03-2025
              * Reason - To add page
              */}
          {/* Added by - Ashlekh on 22-03-2025
          Reason - To add pages */}
          <Route path="/faculty/management" element={<AcademicsManagement />} />
          <Route path="/faculty/commerce" element={<Commerce />} />
          <Route path="/faculty/communication" element={<Communication />} />
          <Route path="/faculty/computers" element={<Computers />} />
          <Route path="/faculty/education" element={<Education />} />
          <Route path="/admission_process" element={<AdmissionProcess />} />
          <Route path="/courses_offered" element={<CoursesOffered />} />
          <Route path="/rules_regulations" element={<RulesAndRegulations />} />
          <Route path="/walk_in_advertisements" element={<WalkinAdvertisements />} />
          <Route path="/strategies" element={<Strategies />} />
          <Route path="/events/independence_day_republic_day" element={<IndependenceDayAndRepublicDay />} />
          <Route path="/ncte/portal" element={<NCTEPortal />} />
          <Route path="/cells/anti-ragging" element={<AntiRagging />} />
          {/* End of code - Ashlekh on 22-03-2025
          Reason - To add pages */}
          {/* Added by - Ashlekh on 26-03-2025
          Reason - To add pages */}
          <Route path="/under_sec_28" element={<UnderSection28 />} />
          <Route path="/under_sec_6" element={<UnderSection6 />} />
          <Route path="/campus_placement" element={<CampusPlacement />} />
          <Route path="/composition" element={<CompositionOfIQAC />} />
          <Route path="/minutes-of-meetings" element={<MinutesOfMeetings />} />
          <Route path="/action-taken-reports" element={<ActionTakenReports />} />
          <Route path="/ssr-and-iqac" element={<SSRAndIQAC />} />
          <Route path="/events/welcome-farewell" element={<WelcomeAndFarewell />} />
          <Route path="/events/jazz-days" element={<JazzDays />} />
          <Route path="/events/sports-activities" element={<SportsActivities />} />
          <Route path="/events/annual-day" element={<AnnualDay />} />
          <Route path="/events/trip-picnic" element={<TripAndPicnic />} />
          <Route path="/events/seminar-workshop" element={<SeminarAndWorkshop />} />
          <Route path="/events/extension-activities" element={<ExtensionActivities />} />
          <Route path="/events/miscellaneous" element={<Miscellaneous />} />
          {/* End of code - Ashlekh on 26-03-2025
          Reason - To add pages */}
          {/* added by tuleshwar on 28-03-25
          reason to   add pages*/}

          <Route path="/cells/anti-sexual-harassment" element={<AntiSexualHarrasment />} />
          
          {/* End of code - tuleshwar on 28-03-25 
          reason to  add pages*/}
          
          {/* added by tuleshwar on 29-03-2025
          reason to add pages */}
          <Route path="/cells/career-guidance-placement" element={<CareerGuidencePlacement />} />
          <Route path="/cells/research" element={<Research />} />
          <Route path="/cells/science-club" element={<ScienceClub />} />
          <Route path="/cells/community-service-lab" element={<CommunityServiceLab/>} />
          <Route path="/cells/cultural-communities" element={<CulturalCommunities/>} />
          <Route path="/cells/discipline" element={<Discipline/>} />
          <Route path="/cells/eco-club" element={<EcoClub/>} />
          <Route path="/cells/feedback-cell" element={<FeedBackCell/>} />
          <Route path="/cells/ugc" element={<UGCCell/>} />
          <Route path="/cells/composition" element={<CompositionOfCell/>} />




          {/* End of code - tuleshwar on 29-03-2025
          reason to add pages */}
          {/* Added by - Ashlekh on 29-03-2025
          Reason - To add Academic calendar and Alumni Association page */}
          <Route path="/academic_calendars" element={<AcademicCalendar />} />
          <Route path="/alumni/association" element={<AlumniAssociation />} />
          {/* End of code - Ashlekh on 29-03-2025
          Reason - To add Academic Calendar and Alumni Association page */}
          {/* Added by - Ashlekh on 31-03-2025
          Reason - To add Important Links, Student Union page and Alumni Registration page*/}
          <Route path="/important-links" element={<ImportantLinks />} />
          <Route path="/student-union" element={<StudentUnion />} />
          <Route path="/alumni/registration" element={<AlumniRegistration />} />
          <Route path="/admission_enquiry_form" element={<AdmissionEnquiryForm />} />
          {/* End of code - Ashlekh on 31-03-2025
          Reason - To add Important Links, Student Union page and Alumni Registration page */}
          {/* Added by - Ashlekh on 03-04-2025
          Reason - To add Library Event page */}
          <Route path="/library_events" element={<LibraryEvents />} />
          {/* End of code - Ashlekh on 03-04-2025
          Reason - To add Library Event page */}
          
          {/* Added by - tuleshwar on 16-04-2025
          Reason - To add Gravience page */}
          <Route path="/cells/gravience" element={<Gravience/>} />
          <Route path="/cells/women-cell" element={<WomenCell/>} />
          <Route path="/cells/nss" element={<NSS/>} />
          <Route path="/cells/placement" element={<Placement/>} />
          <Route path="/cells/scholarship" element={<Scholarship/>} />
          <Route path="/art_and_craft" element={<ArtAndCraft/>} />
          <Route path="curriculum_development" element={<CurriculumDevelopment/>} />
          <Route path="/music" element={<Music/>} />
          <Route path="/sport_club" element={<SportsClub/>} />
          {/* End of code - tuleshwar on 16-04-2025
          Reason - To add Gravience page */}
          {/* Added by - Ashlekh on 17-04-2025
          Reason - To add Miscellaneous Detail */}
          <Route path="/events/miscellaneous_detail" element={<MiscellaneousDetail/>} />
          {/* End of code - Ashlekh on 17-04-2025
          Reason - To add Miscellaneous Detail */}
          {/* Added by - Ashlekh on 18-04-2025
          Reason - To add Mangement Gallery  */}
          <Route path="/management_gallery" element={<ManagementGallery/>} />
          {/* End of code - Ashlekh on 18-04-2025
          Reason - To add Management Gallery */}
        </Routes>
      </div>
      <RequestCallback />
      <SocialIcons />
    </div>
  );
};

export default BasePage;
