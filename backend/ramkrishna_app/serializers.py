from rest_framework.serializers import ModelSerializer
from .models import *
from rest_framework import serializers


class UserSerializer(ModelSerializer):
    class Meta:
        model = User
        fields = '__all__'

class ResearchAndDevelopmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = ResearchAndDevelopment
        fields = "__all__"

class HomepageSerializer(serializers.ModelSerializer):
    class Meta:
        model = Homepage
        fields = "__all__"

class SettingSerializer(serializers.ModelSerializer):
    class Meta:
        model = Setting
        fields = "__all__"

class SocialLinkSerializer(serializers.ModelSerializer):
    class Meta:
        model = SocialLink
        fields = "__all__"

class AboutUsSerializer(serializers.ModelSerializer):
    class Meta:
        model = AboutUs
        fields = "__all__"


class AboutUsAchievementSerializer(serializers.ModelSerializer):
    class Meta:
        model = AboutUsAchievement
        fields = "__all__"

class UpcomingCertificationSerializer(serializers.ModelSerializer):
    class Meta:
        model = UpcomingCertification
        fields = "__all__"

class BusinessPrincipleSerializer(serializers.ModelSerializer):
    class Meta:
        model = BusinessPrinciple
        fields = "__all__"

class EventsSerializer(serializers.ModelSerializer):
    class Meta:
        model = Events
        fields = "__all__"

class MissionAndVisionSerializer(serializers.ModelSerializer):
    class Meta:
        model = MissionAndVision
        fields = "__all__"

class WhyUsSerializer(serializers.ModelSerializer):
    class Meta:
        model = WhyUs
        fields = "__all__"


class WhyUsStrengthSerializer(serializers.ModelSerializer):
    class Meta:
        model = WhyUsStrength
        fields = "__all__"

class BlogSerializer(serializers.ModelSerializer):
    class Meta:
        model = Blog
        fields = "__all__"

class GalleryImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = GalleryImage
        fields = "__all__"


class GalleryVideoSerializer(serializers.ModelSerializer):
    class Meta:
        model = GalleryVideo
        fields = "__all__"

class TexferSerializer(serializers.ModelSerializer):
    class Meta:
        model = Texfer
        fields = "__all__"

class HomePageCompanyGroupSerializer(serializers.ModelSerializer):
    class Meta:
        model = HomePageCompanyGroup
        fields = "__all__"

class ContactUsRequestSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactUsRequest
        fields = "__all__"

class CertificateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Certificate
        fields = "__all__"


class CertificatePageContentSerializer(serializers.ModelSerializer):
    class Meta:
        model = CertificatePageContent
        fields = "__all__"

class RequestCallbackSerializer(serializers.ModelSerializer):
    class Meta:
        model = RequestCallback
        fields = "__all__"


class PrivacyPolicySerializer(serializers.ModelSerializer):
    class Meta:
        model = PrivacyPolicy
        fields = "__all__"

class TermsAndConditionsSerializer(serializers.ModelSerializer):
    class Meta:
        model = TermsAndConditions
        fields = "__all__"


class HomePageCustomerAndProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = HomePageCustomerAndProduct
        fields = "__all__"


class HomePageDropDownSerializer(serializers.ModelSerializer):
    class Meta:
        model = HomePageDropDown
        fields = "__all__"


class ManagementMemberSerializer(serializers.ModelSerializer):
    class Meta:
        model = ManagementMember
        fields = "__all__"


class HomePageLinkAndImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = HomePageLinkAndImage
        fields = "__all__"


class ProductPageImageAndDescriptionSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductPageImageAndDescription
        fields = "__all__"


class HomePageImageAndDescriptionSerializer(serializers.ModelSerializer):
    class Meta:
        model = HomePageImageAndDescription
        fields = "__all__"

"""
# Added by - Ashlekh on 15-03-2025
# Reason - To add serializer
"""
class VisionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Vision
        fields = "__all__"

class MissionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Mission
        fields = "__all__"

class ObjectiveSerializer(serializers.ModelSerializer):
    class Meta:
        model = Objective
        fields = "__all__"

class CoreValueSerializer(serializers.ModelSerializer):
    class Meta:
        model = CoreValue
        fields = "__all__"

class CampusSerializer(serializers.ModelSerializer):
    class Meta:
        model = Campus
        fields = "__all__"

class SeminarHallSerializer(serializers.ModelSerializer):
    class Meta:
        model = SeminarHall
        fields = "__all__"

class CanteenSerializer(serializers.ModelSerializer):
    class Meta:
        model = Canteen
        fields = "__all__"

class SportSerializer(serializers.ModelSerializer):
    class Meta:
        model = Sport
        fields = "__all__"

class PrincipalDeskSerializer(serializers.ModelSerializer):
    class Meta:
        model = PrincipalDesk
        fields = "__all__"

class ManagementSerializer(serializers.ModelSerializer):
    class Meta:
        model = Management
        fields = "__all__"

class AdministrativeStaffSerializer(serializers.ModelSerializer):
    class Meta:
        model = AdministrativeStaff
        fields = "__all__"

class OtherStaffMemberSerializer(serializers.ModelSerializer):
    class Meta:
        model = OtherStaffMember
        fields = "__all__"
"""
# End of code - Ashlekh on 15-03-2025
# Reason - To add serializer
"""

"""
# Added by - Ashlekh on 22-03-2025
# Reason - To add serializers of different Academic models
"""
class CommerceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Commerce
        fields = "__all__"

class ComputerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Computer
        fields = "__all__"

class CommunicationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Communication
        fields = "__all__"

class EducationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Education
        fields = "__all__"

class AcademicsManagementSerializer(serializers.ModelSerializer):
    class Meta:
        model = AcademicsManagement
        fields = "__all__"
"""
# End of code - Ashlekh on 22-03-2025
# Reason - To add serializers of different Academic models
"""

"""
# Added by - Ashlekh on 25-03-2025
# Reason - To add serializers of different Academic models
"""
class CoursesOfferedSerializer(serializers.ModelSerializer):
    class Meta:
        model = CoursesOffered
        fields = "__all__"

class AdmissionProcessSerializer(serializers.ModelSerializer):
    class Meta:
        model = AdmissionProcess
        fields = "__all__"

class RulesAndRegulationSerializer(serializers.ModelSerializer):
    class Meta:
        model = RulesAndRegulation
        fields = "__all__"
"""
# End of code - Ashlekh on 25-03-2025
# Reason - To add serializers of different Academic models
"""

"""
# Added by - Ashlekh on 25-03-2025
# Reason - To add serializer for Walk-in Advertisement, Strategies, Independence Day And Republic Day, NCTE Portal and Anti Ragging
"""
class WalkinAdvertisementSerializer(serializers.ModelSerializer):
    class Meta:
        model = WalkinAdvertisement
        fields = "__all__"


class StrategiesSerializer(serializers.ModelSerializer):
    class Meta:
        model = Strategies
        fields = "__all__"


class IndependenceDayAndRepublicDaySerializer(serializers.ModelSerializer):
    class Meta:
        model = IndependenceDayAndRepublicDay
        fields = "__all__"


class NCTEPortalSerializer(serializers.ModelSerializer):
    class Meta:
        model = NCTEPortal
        fields = "__all__"


class AntiRaggingSerializer(serializers.ModelSerializer):
    class Meta:
        model = AntiRagging
        fields = "__all__"
"""
# End of code - Ashlekh on 25-03-2025
# Reason - To add serializer for Walk-in Advertisement, Strategies, Independence Day And Republic Day, NCTE Portal and Anti Ragging
"""

"""
# Added by - Ashlekh on 26-03-2025
# Reason - To add serializers for Under Section 28, Under Section 6, Campus placement
"""
class UnderSection28Serializer(serializers.ModelSerializer):
    class Meta:
        model = UnderSection28
        fields = "__all__"

class UnderSection6Serializer(serializers.ModelSerializer):
    class Meta:
        model = UnderSection6
        fields = "__all__"

class CampusPlacementSerializer(serializers.ModelSerializer):
    class Meta:
        model = CampusPlacement
        fields = "__all__"
"""
# End of code - Ashlekh on 26-03-2025
# Reason - To add serializers for Under Section 28, Under Section 6, Campus placement
"""

"""
# Added by - Ashlekh on 26-03-2025
# Reason - To add serializers for models of IQAC
"""
class CompositionOfIQACSerializer(serializers.ModelSerializer):
    class Meta:
        model = CompositionOfIQAC
        fields = "__all__"

class MinutesOfMeetingSerializer(serializers.ModelSerializer):
    class Meta:
        model = MinutesOfMeeting
        fields = "__all__"

class ActionTakenReportSerializer(serializers.ModelSerializer):
    class Meta:
        model = ActionTakenReport
        fields = "__all__"

class SSRAndIQACSerializer(serializers.ModelSerializer):
    class Meta:
        model = SSRAndIQAC
        fields = "__all__"
"""
# End of code - Ashlekh on 26-03-2025
# Reason - To add serializers for models of IQAC
"""

"""
# Added by - Ashlekh on 26-03-2025
# Reason - To add serializers for Events/Activity models
"""
class WelcomeAndFarewellSerializer(serializers.ModelSerializer):
    class Meta:
        model = WelcomeAndFarewell
        fields = "__all__"

class JazzDaySerializer(serializers.ModelSerializer):
    class Meta:
        model = JazzDay
        fields = "__all__"

class SportsActivitiesSerializer(serializers.ModelSerializer):
    class Meta:
        model = SportsActivities
        fields = "__all__"

class AnnualDaySerializer(serializers.ModelSerializer):
    class Meta:
        model = AnnualDay
        fields = "__all__"

class TripAndPicnicSerializer(serializers.ModelSerializer):
    class Meta:
        model = TripAndPicnic
        fields = "__all__"

class SeminarAndWorkshopSerializer(serializers.ModelSerializer):
    class Meta:
        model = SeminarAndWorkshop
        fields = "__all__"

class ExtensionActivitiesSerializer(serializers.ModelSerializer):
    class Meta:
        model = ExtensionActivities
        fields = "__all__"

class MiscellaneousSerializer(serializers.ModelSerializer):
    class Meta:
        model = Miscellaneous
        fields = "__all__"
"""
# End of code - Ashlekh on 26-03-2025
# Reason - To add serializers for Events/Activity models
"""

"""
# Added by - Ashlekh on 27-03-2025
# Reason - To add serializers for Career guidance & Placement, Research, Science Club, Community Service Lab, Cultural Communities, Discipline, Eco Club, Feedback Cell, UGC Cell, Composition of Cells
"""
class AntiSexualHarrasmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = AntiSexualHarrasment
        fields = "__all__"

class CareerGuidanceAndPlacementSerializer(serializers.ModelSerializer):
    class Meta:
        model = CareerGuidanceAndPlacement
        fields = "__all__"

class ResearchSerializer(serializers.ModelSerializer):
    class Meta:
        model = Research
        fields = "__all__"

class ScienceClubSerializer(serializers.ModelSerializer):
    class Meta:
        model = ScienceClub
        fields = "__all__"

class CommunityServiceLabSerializer(serializers.ModelSerializer):
    class Meta:
        model = CommunityServiceLab
        fields = "__all__"

class CulturalCommunitiesSerializer(serializers.ModelSerializer):
    class Meta:
        model = CulturalCommunities
        fields = "__all__"

class DisciplineSerializer(serializers.ModelSerializer):
    class Meta:
        model = Discipline
        fields = "__all__"

class EcoClubSerializer(serializers.ModelSerializer):
    class Meta:
        model = EcoClub
        fields = "__all__"

class FeedbackCellSerializer(serializers.ModelSerializer):
    class Meta:
        model = FeedbackCell
        fields = "__all__"

class UGCCellSerializer(serializers.ModelSerializer):
    class Meta:
        model = UGCCell
        fields = "__all__"

class CompositionOfCellSerializer(serializers.ModelSerializer):
    class Meta:
        model = CompositionOfCell
        fields = "__all__"
"""
# End of code - Ashlekh on 27-03-2025
# Reason - To add serializers for Career guidance & Placement, Research, Science Club, Community Service Lab, Cultural Communities, Discipline, Eco Club, Feedback Cell, UGC Cell, Composition of Cells
"""
"""
# Added by - Ashlekh on 29-03-2025
# Reason - To add serializer for Academic Calendar & Academic Session
"""
class AcademicCalendarSerializer(serializers.ModelSerializer):
    class Meta:
        model = AcademicCalendar
        fields = "__all__"

class AcademicSessionSerializer(serializers.ModelSerializer):
    class Meta:
        model = AcademicSession
        fields = "__all__"
"""
# End of code - Ashlekh on 29-03-2025
# Reason - To add serializer for Academic Calendar & Academic Session
"""

"""
# Added by - Ashlekh on 29-03-2025
# Reason - To add serializer for Courses model
"""
class CourseSerializer(serializers.ModelSerializer):
    class Meta:
        model = Course
        fields = "__all__"
"""
# End of code - Ashlekh on 29-03-2025
# Reason - To add serializer for Courses model
"""

"""
# Added by - Ashlekh on 29-03-2025
# Reason - To add serializer for Alumni Association
"""
class AlumniAssociationSerializer(serializers.ModelSerializer):
    class Meta:
        model = AlumniAssociation
        fields = "__all__"

class AlumniMemberSerializer(serializers.ModelSerializer):
    class Meta:
        model = AlumniMember
        fields = "__all__"
"""
# End of code - Ashlekh on 29-03-2025
# Reason - To add serializer for Alumni Association
"""

"""
# Added by - Ashlekh on 31-03-2025
# Reason - To add serializer for Student Union, Student detail, Important Link & Important Link table
"""
class StudentUnionSerializer(serializers.ModelSerializer):
    class Meta:
        model = StudentUnion
        fields = "__all__"

class StudentUnionDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = StudentUnionDetail
        fields = "__all__"

class ImportantLinkSerializer(serializers.ModelSerializer):
    class Meta:
        model = ImportantLink
        fields = "__all__"

class ImportantLinkTableSerializer(serializers.ModelSerializer):
    class Meta:
        model = ImportantLinkTable
        fields = "__all__"
"""
# End of code - Ashlekh on 31-03-2025
# Reason - To add serializer for Student Union, Student detail, Important Link & Important Link table
"""

"""
# Added by - Ashlekh on 01-01-2025
# Reason - To add serializer for Alumni Registration & AdmissionEnquiryDetail
"""
class AlumniRegistrationRequestSerializer(serializers.ModelSerializer):
    class Meta:
        model = AlumniRegistrationRequest
        fields = "__all__"

class AlumniRegistrationDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = AlumniRegistrationDetail
        fields = "__all__"

class AdmissionEnquiryDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = AdmissionEnquiryDetail
        fields = "__all__"

class AdmissionEnquiryRequestSerializer(serializers.ModelSerializer):
    class Meta:
        model = AdmissionEnquiryRequest
        fields = "__all__"
"""
# End of code - Ashlekh on 01-01-2025
# Reason - To add serializer for Alumni Registration Request & AdmissionEnquiryDetail
"""

"""
# Added by - Ashlekh on 02-04-2025
# Reason - To add serializer for FooterLink
"""
class FooterLinkSerializer(serializers.ModelSerializer):
    class Meta:
        model = FooterLink
        fields = "__all__"
"""
# End of code - Ashlekh on 02-04-2025
# Reason - To add serializer for FooterLink
"""

"""
# Added by - Ashlekh on 03-04-2025
# Reason - To add serializer for Library Events
"""
class LibraryEventSerializer(serializers.ModelSerializer):
    class Meta:
        model = LibraryEvent
        fields = "__all__"
"""
# End of code - Ashlekh on 03-04-2025
# Reason - To add serializer for Library Events
"""

"""
# Added by - Ashlekh on 11-04-2025
# Reason - To add serializer for SSR And IQAC Link
"""
class SSRAndIQACDocumentSerializer(serializers.ModelSerializer):
    class Meta:
        model = SSRAndIQACDocument
        fields = "__all__"
"""
# End of code - Ashlekh on 11-04-2025
# Reason - To add serializer for SSR And IQAC Link
"""

"""
# Added by - Ashlekh on 12-04-2025
# Reason - To add serializer for ManagementTeam
"""
class ManagementTeamSerializer(serializers.ModelSerializer):
    class Meta:
        model = ManagementTeam
        fields = "__all__"
"""
# End of code - Ashlekh on 12-04-2025
# Reason - To add serializer for ManagementTeam
"""

"""
# Added by - Ashlekh on 14-04-2025
# Reason - To add serializer for Administrative Member
"""
class AdministrativeMemberSerializer(serializers.ModelSerializer):
    class Meta:
        model = AdministrativeMember
        fields = "__all__"
"""
# End of code - Ashlekh on 14-04-2025
# Reason - To add serializer for Adminstrative Member
"""

"""
# Added by - Ashlekh on 15-04-2025
# Reason - To add serializer for Other Staff Member List
"""
class OtherStaffMemberListSerializer(serializers.ModelSerializer):
    class Meta:
        model = OtherStaffMembersList
        fields = "__all__"
"""
# End of code - Ashlekh on 15-04-2025
# Reason - To add serializer for Other Staff Member List
"""

"""
# Added by - Ashlekh on 15-04-2025
# Reason - To add serializers for different models
"""
class GravienceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Gravience
        fields = "__all__"

class WomenCellSerializer(serializers.ModelSerializer):
    class Meta:
        model = WomenCell
        fields = "__all__"

class ScholarshipSerializer(serializers.ModelSerializer):
    class Meta:
        model = Scholarship
        fields = "__all__"

class NSSSerializer(serializers.ModelSerializer):
    class Meta:
        model = NSS
        fields = "__all__"

class ArtAndCraftSerializer(serializers.ModelSerializer):
    class Meta:
        model = ArtAndCraft
        fields = "__all__"

class CurriculumDevelopmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = CurriculumDevelopment
        fields = "__all__"

class MusicSerializer(serializers.ModelSerializer):
    class Meta:
        model = Music
        fields = "__all__"

class SportClubSerializer(serializers.ModelSerializer):
    class Meta:
        model = SportClub
        fields = "__all__"
"""
# End of code - Ashlekh on 15-04-2025
# Reason - To add serializers for different models
"""

"""
# Added by - Ashlekh on 16-04-2025
# Reason - To add serializers for MiscellaneousTitle and MiscellaneousImage
"""
class MiscellaneousTitleSerializer(serializers.ModelSerializer):
    class Meta:
        model = MiscellaneousTitle
        fields = ["id", "title"]


class MiscellaneousImageSerializer(serializers.ModelSerializer):
    title_id = MiscellaneousTitleSerializer(read_only=True)

    class Meta:
        model = MiscellaneousImage
        fields = ["id", "image", "title_id"]
"""
# End of code - Ashlekh on 16-04-2025
# Reason - To add serializers for MiscellaneousTitle and MiscellanousImage
"""

"""
# Added by - Ashlekh on 18-04-2025
# Reason - To add serializer for Management Gallery Image & Management Gallery Video
"""
class ManagementGalleryImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ManagementGalleryImage
        fields = "__all__"

class ManagementGalleryVideoSerializer(serializers.ModelSerializer):
    class Meta:
        model = ManagementGalleryVideo
        fields = "__all__"
"""
# End of code - Ashlekh on 18-04-2025
# Reason - To add serializer for Management Gallery Image & Management Gallery Video
"""

"""
# Added by - Ashlekh on 18-04-2025
# Reason - To add serializer for Academic Management Table
"""
class AcademicManagementTableSerializer(serializers.ModelSerializer):
    class Meta:
        model = AcademicManagementTable
        fields = "__all__"
"""
# End of code - Ashlekh on 18-04-2025
# Reason - To add serializer for Academic Management Table
"""

"""
# Added by - Ashlekh on 19-04-2025
# Reason - To add serializer for Commerce, Computers, Communication, Education
"""
class CommerceFacultyTableSerializer(serializers.ModelSerializer):
    class Meta:
        model = CommerceFacultyTable
        fields = "__all__"

class ComputerFacultyTableSerializer(serializers.ModelSerializer):
    class Meta:
        model = ComputerFacultyTable
        fields = "__all__"

class CommunicationFacultyTableSerializer(serializers.ModelSerializer):
    class Meta:
        model = CommunicationFacultyTable
        fields = "__all__"

class EducationFacultyTableSerializer(serializers.ModelSerializer):
    class Meta:
        model = EducationFacultyTable
        fields = "__all__"
"""
# End of code - Ashlekh on 19-04-2025
# Reason - To add serializer for Commerce, Computers, Communication, Education
"""