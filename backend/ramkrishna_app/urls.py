from django.urls import path

from .views import *
urlpatterns = [
    path('signup/', SignupAPIView.as_view()),
    path('login/', LoginAPIView.as_view()),
    path('refresh/', TokenAPIVIew.as_view()),
    path('user/', UserAPIView.as_view()),
    path('research-and-development/', ResearchAndDevelopmentView.as_view()),
    path('homepage/', HomepageView.as_view()),
    path('setting/', SettingView.as_view()),
    path('social-link/', SocialIconView.as_view()),
    path('search/', SearchAPIView.as_view(), name='search-api'),
    path('about-us/', AboutUsView.as_view()),
    path('events/', EventsView.as_view()),
    path('singleEvent/<int:id>/', singleEventView.as_view()),
    path('mission_and_vision/', MissionAndVisionView.as_view()),
    path('why_us/', WhyUsView.as_view()),
    path('blog/', BlogDetailsView.as_view()),
    path('gallery/', GalleryPageView.as_view()),
    path('texfer/', TexferPageView.as_view()),
    path('contact_request/', ContactUsRequestView.as_view()),
    path('contact/', ContactUsDetailsView.as_view()),
    path('certificate/', CertificationView.as_view()),
    path('request-callback/', RequestCallbackView.as_view()),
    path('privacy-policy/', PrivacyPolicyView.as_view()),
    path('terms-and-conditions/', TermsAndConditionsView.as_view()),
    # Added by - Ashlekh on 15-03-2025
    # Reason - To add url path for API
    path('vision/', VisionDetailsView.as_view()),
    path('mission/', MissionDetailsView.as_view()),
    path('objective/', ObjectiveDetailsView.as_view()),
    path('core_value/', CoreValueDetailsView.as_view()),
    path('campus/', CampusDetailsView.as_view()),
    path('seminar_hall/', SeminarHallDetailsView.as_view()),
    path('canteen/', CanteenDetailsView.as_view()),
    path('sport/', SportDetailsView.as_view()),
    path('principal_desk/', PrincipalDeskDetailsView.as_view()),
    path('management/', ManagementDetailsView.as_view()),
    path('administrative_staff/', AdministrativeStaffDetailsView.as_view()),
    path('other_staff_members/', OtherStaffMembersDetailsView.as_view()),
    # End of code - Ashlekh on 15-03-2025
    # Reason - To add url path for API
    # Added by - Ashlekh on 22-03-2025
    # Reason - To add url path for different API of Academics
    path('commerce/', CommerceDetailsView.as_view()),
    path('computer/', ComputerDetailsView.as_view()),
    path('communication/', CommunicationDetailsView.as_view()),
    path('education/', EducationDetailsView.as_view()),
    path('academics_management/', AcademicsManagementDetailsView.as_view()),
    # End of code - Ashlekh on 22-03-2025
    # Reason - To add url path for different API of Academics
    # Added by - Ashlekh on 25-03-2025
    # Reason - To add url path for different API of Academics
    path('courses_offered/', CoursesOfferedDetailsView.as_view()),
    path('admission_process/', AdmissionProcessDetailsView.as_view()),
    path('rules_and_regulation/', RulesAndRegulationDetailsView.as_view()),
    # End of code - Ashlekh on 25-03-2025
    # Reason - To add url path for different API of Academics
    # Added by - Ashlekh on 25-03-2025
    # Reason - To add url of Walk-in Advertisement, Strategies, Independence Day And Republic Day, NCTE Portal and Anti Ragging
    path('walkin_advertisement/', WalkinAdvertisementDetailsView.as_view()),
    path('strategies/', StrategiesDetailsView.as_view()),
    path('independence_day_and_republic_day/', IndependenceDayAndRepublicDayDetailsView.as_view()),
    path('ncte_portal/', NCTEPortalDetailsView.as_view()),
    path('anti_ragging/', AntiRaggingDetailsView.as_view()),
    # End of code - Ashlekh on 25-03-2025
    # Reason - To add url of Walk-in Advertisement, Strategies, Independence Day And Republic Day, NCTE Portal and Anti Ragging
    # Added by - Ashlekh on 26-03-2025
    # Reason - To add url for Under Section 28, Under Section 6, Campus Placement
    path('under_section_28/', UnderSection28DetailsView.as_view()),
    path('under_section_6/', UnderSection6DetailsView.as_view()),
    path('campus_placement/', CampusPlacementDetailsView.as_view()),
    # End of code - Ashlekh on 26-03-2025
    # Reason - To add url for Under Section 28, Under Section 6, Campus Placement
    # Added by - Ashlekh on 26-03-2025
    # Reason - To add url for different IQAC pages
    path('composition_of_iqac/', CompositionOfIQACDetailsView.as_view()),
    path('minutes_of_meeting/', MinutesOfMeetingDetailsView.as_view()),
    path('action_taken_report/', ActionTakenReportDetailsView.as_view()),
    path('ssr_and_iqac/', SSRAndIQACDetailsView.as_view()),
    # End of code - Ashlekh on 26-03-2025
    # Reason - To add url for different IQAC pages
    # Added by - Ashlekh on 26-03-2025
    # Reason - To add url for different Events/Activity pages
    path('welcome_and_farewell/', WelcomeAndFarewellDetailsView.as_view()),
    path('jazz_day/', JazzDayDetailsView.as_view()),
    path('sports_activities/', SportsActivitiesDetailsView.as_view()),
    path('annual_day/', AnnualDayDetailsView.as_view()),
    path('trip_and_picnic/', TripAndPicnicDetailsView.as_view()),
    path('seminar_and_workshop/', SeminarAndWorkshopDetailsView.as_view()),
    path('extension_activities/', ExtensionActivitiesDetailsView.as_view()),
    path('miscellaneous/', MiscellaneousDetailsView.as_view()),
    # End of code - Ashlekh on 26-03-2025
    # Reason - To add url for different Events/Activity pages
    # Added by - Ashlekh on 27-03-2025
    # Reason - To add url for different pages Career guidance & Placement, Research, Science Club, Community Service Lab, Cultural Communities, Discipline, Eco Club, Feedback Cell, UGC Cell, Composition of Cells
    path('anti-sexual-harrasment/', AntiSexualHarrasmentDetailsView.as_view()),
    path('career-guidance-placement/', CareerGuidanceAndPlacementDetailsView.as_view()),
    path('research/', ResearchDetailsView.as_view()),
    path('science-club/', ScienceClubDetailsView.as_view()),
    path('community-service-lab/', CommunityServiceLabDetailsView.as_view()),
    path('cultural-communities/', CulturalCommunitiesDetailsView.as_view()),
    path('discipline/', DisciplineDetailsView.as_view()),
    path('eco-club/', EcoClubDetailsView.as_view()),
    path('feedback-cell/', FeedbackCellDetailsView.as_view()),
    path('ugc-cell/', UGCCellDetailsView.as_view()),
    path('composition-of-cell/', CompositionOfCellDetailsView.as_view()),
    # End of code - Ashlekh on 27-03-2025
    # Reason - To add url for different pages (Career guidance & Placement, Research, Science Club, Community Service Lab, Cultural Communities, Discipline, Eco Club, Feedback Cell, UGC Cell, Composition of Cells)
    # Added by - Ashlekh on 29-03-2025
    # Reason - To add url for getting details of Academic Calendar
    path('academic_calendar/', AcademicCalendarDetailsView.as_view()),
    # End of code - Ashlekh on 29-03-2025
    # Reason - To add url for getting details of Academic Calendar
    # Added by - Ashlekh on 29-03-2025
    # Reason - To add url for getting Alumni Details
    path('alumni_association/', AlumniDetailsView.as_view()),
    # End of code - Ashlekh on 29-03-2025
    # Reason - To add url for getting Alumni Details
    # Added by - Ashlekh on 31-03-2025
    # Reason - To add url for getting Student Union & Important Links page details
    path('student_union/', StudentUnionDetailsView.as_view()),
    path('important_link/', ImportantLinkDetailsView.as_view()),
    # End of code - Ashlekh on 31-03-2025
    # Reason - To add url for getting Student Union & Important Links page details
    # Added by - Ashlekh on 01-04-2025
    # Reason - URL to save & to get alumni & admission details
    path('alumni_registration/', AlumniRegistrationRequestView.as_view()),
    path('alumni_registration_detail/', AlumniRegistrationDetailsView.as_view()),
    path('admission_enquiry_detail/', AdmissionEnquiryDetailsView.as_view()),
    path('admission_request/', AdmissionEnquiryRequestDetailsView.as_view()),
    # End of code - Ashlekh on 01-04-2025
    # Reason - URL to save & to get alumni & admission details
    # Added by - Ashlekh on 02-04-2025
    # Reason - URL to get details of footer
    path('footer_detail/', FooterDetailsView.as_view()),
    # End of code - Ashlekh on 02-04-2025
    # Reason - URL to get details of footer
    # Added by - Ashlekh on 03-04-2025
    # Reason - URL to get details of Library Events
    path('library_event/', LibraryEventDetailsView.as_view()),
    # End of code - Ashlekh on 03-04-2025
    # Reason - URL to get details of Library Events
    # Added by - Ashlekh on 15-04-2025
    # Reason - URL to get details of different pages
    path('gravience_detail/', GravienceDetailsView.as_view()),
    path('womencell_detail/', WomenCellDetailsView.as_view()),
    path('scholarship_detail/', ScholarshipDetailsView.as_view()),
    path('nss_detail/', NSSDetailsView.as_view()),
    path('art_and_craft_detail/', ArtAndCraftDetailsView.as_view()),
    path('curriculum_development_detail/', CurriculumDevelopmentDetailsView.as_view()),
    path('music_detail/', MusicDetailsView.as_view()),
    path('sportclub_detail/', SportClubDetailsView.as_view()),
    # End of code - Ashlekh on 15-04-2025
    # Reason - URL to get details of different pages
    # Added by - Ashlekh on 17-04-2025
    # Reason - URL to get miscellaneous images
    path('miscellaneous_image/', MiscellaneousImagesView.as_view()),
    # End of code - Ashlekh on 17-04-2025
    # Reason - URL to get miscellaneous images
    # Added by - Ashlekh on 18-04-2025
    # Reason - URL to get details of Management Gallery
    path('management_gallery/', ManagementGalleryPageView.as_view()),
    # End of code - Ashlekh on 18-04-2025
    # Reason - URL to get details of Management Gallery
]
