
from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.response import Response
from django.contrib.auth.hashers import check_password
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.permissions import IsAuthenticated
from rest_framework_simplejwt.authentication import JWTAuthentication
from django.contrib.auth.hashers import make_password
from .models import *
from .serializers import *
import json
from django.http.response import JsonResponse
import logging
from django.db.models import Q

logger = logging.getLogger("custom_logger")

class SignupAPIView(APIView):
    def post(self, request):

        data = {
            "username": request.data["email"],
            "email": request.data["email"],
            "password": make_password(request.data["password"]),
            "confirm_password": request.data["confirm_password"],
            "contact_number": request.data["contact_number"],
            "first_name": request.data["first_name"],
            "last_name": request.data["last_name"],
        }
        userSerializer = UserSerializer(data=data)

        try:
            if userSerializer.is_valid(raise_exception=True):
                userSerializer.save()
                return Response("Registration done successfully", 200)
        except Exception as e:
            logger.error(f"{e}")
            if "email" in userSerializer.errors.keys():
                return Response("Email already registered", 500)
            return Response(userSerializer.errors, 500)

class LoginAPIView(APIView):
    def post(self, request):
        email = request.data["email"]
        password = request.data["password"]
        try:
            user = User.objects.get(email=email)

            if check_password(password, user.password):
                if user.is_active:
                    refresh = RefreshToken.for_user(user)

                    userSerializer = UserSerializer(user)
                    return Response({
                        'refresh': str(refresh),
                        'access': str(refresh.access_token),
                        'user': userSerializer.data
                    })
                else:
                    return Response("User is blocked. Please contact the admin", 401)
            else:

                return Response("Invalid username or password", 401)
        except Exception as e:
            logger.error(f"{e}")
            return Response("User not found", 404)


class TokenAPIVIew(APIView):
    def post(self, request):
        try:
            refresh_token = request.data["refresh_token"]
            refresh = RefreshToken(refresh_token)

            return Response({
                'refresh':     str(refresh),
                'access': str(refresh.access_token),
            })
        except Exception as e:
            logger.error(f"{e}")
            return Response({
                "message": "Token expired"
            }, 500)


class UserAPIView(APIView):
    authentication_classes = [JWTAuthentication]
    permission_classes = [IsAuthenticated]

    def get(self, request):
        userSerializer = UserSerializer(request.user)
        return Response({"user": userSerializer.data})

class ResearchAndDevelopmentView(APIView):
    def get(self, request):
        researchAndDevelopmentDetails = ResearchAndDevelopment.objects.first()

        try:
            if researchAndDevelopmentDetails is None:
                return Response({"error": 'No research and development details found'}, status=404)

            researchAndDevelopmentDetailsSerializer = ResearchAndDevelopmentSerializer(
                researchAndDevelopmentDetails,
            )
            return Response(
                {
                    "researchAndDevelopment_details": researchAndDevelopmentDetailsSerializer.data
                },
                status=200,
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class HomepageView(APIView):
    def get(self, request):
        try:
            homepageDetails = Homepage.objects.all().order_by("id")
            whyUs = WhyUs.objects.all().order_by("-id")
            whyUsStrength = WhyUsStrength.objects.first()
            homePageCompanyGroup = HomePageCompanyGroup.objects.all().order_by("-id")
            homePageCompanyGroupSerializer = HomePageCompanyGroupSerializer(
                homePageCompanyGroup, many=True)
            galleryVideo = GalleryVideo.objects.all().order_by("-id")
            galleryVideoSerializer = GalleryVideoSerializer(
                galleryVideo, many=True)
            homepageDetailsSerializer = HomepageSerializer(
                homepageDetails, many=True
            )

            whyUsSerializer = WhyUsSerializer(whyUs, many=True)

            whyUsStrengthSerializer = WhyUsStrengthSerializer(whyUsStrength)
            homePageCustomerAndProduct = HomePageCustomerAndProduct.objects.first()
            homePageCustomerAndProductSerializer = HomePageCustomerAndProductSerializer(
                homePageCustomerAndProduct)
            homePageDropDown = HomePageDropDown.objects.all().order_by("id")
            homePageDropDownSerializer = HomePageDropDownSerializer(
                homePageDropDown, many=True)
            homePageLinkAndImage = HomePageLinkAndImage.objects.all().order_by("-id")
            homePageLinkAndImageSerializer = HomePageLinkAndImageSerializer(
                homePageLinkAndImage, many=True)
            homePageImageAndDescription = HomePageImageAndDescription.objects.all().order_by("id")
            homePageImageAndDescriptionSerializer = HomePageImageAndDescriptionSerializer(homePageImageAndDescription, many=True)
            settingDetails = Setting.objects.first()
            settingDetailsSerializer = SettingSerializer(settingDetails)

            return Response(
                {
                    "homepage_details": homepageDetailsSerializer.data,
                    "why_us_pointers": whyUsSerializer.data,
                    "why_us_strength": whyUsStrengthSerializer.data,
                    "company_group": homePageCompanyGroupSerializer.data,
                    "gallery_video": galleryVideoSerializer.data,
                    "home_page_customer_and_product": homePageCustomerAndProductSerializer.data,
                    "home_page_drop_down": homePageDropDownSerializer.data,
                    "home_page_link_image": homePageLinkAndImageSerializer.data,
                    "home_page_image_and_description": homePageImageAndDescriptionSerializer.data,
                    "setting_details": settingDetailsSerializer.data,
                },
                status=200,
            )

        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class SettingView(APIView):
    def get(self, request):
        settingDetails = Setting.objects.first()

        try:
            if settingDetails is None:
                return Response({"error": 'No content found'}, status=404)

            settingDetailsSerializer = SettingSerializer(
                settingDetails,
            )
            return Response(
                {
                    "setting_details": settingDetailsSerializer.data
                },
                status=200,
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class SocialIconView(APIView):
    def get(self, request):
        try:
            socialLinkDetails = SocialLink.objects.all()

            if not socialLinkDetails.exists():
                return Response({"error": 'No content found'}, status=404)

            socialLinkSerializer = SocialLinkSerializer(
                socialLinkDetails, many=True
            )
            return Response(
                {
                    "social_icon_details": socialLinkSerializer.data
                },
                status=200,
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class AboutUsView(APIView):
    def get(self, request):
        aboutUsDetails = AboutUs.objects.first()
        aboutUsAchievement = AboutUsAchievement.objects.all().order_by("-id")
        try:
            aboutUsDetailsSerializer = AboutUsSerializer(
                aboutUsDetails,
            )
            aboutUsAchievementSerializer = AboutUsAchievementSerializer(
                aboutUsAchievement, many=True
            )
            return Response(
                {
                    "about_us_details": (
                        aboutUsDetailsSerializer.data
                        if aboutUsDetailsSerializer.data
                        else None
                    ),
                    "about_us_achievement": (
                        aboutUsAchievementSerializer.data
                    )
                },
                status=200,
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class SearchAPIView(APIView):
    def post(self, request, *args, **kwargs):
        search_query = request.data.get('search', '')
        if search_query:
            search_terms = search_query.split()
            query = Q()
            for term in search_terms:
                query |= Q(name__icontains=term) | Q(
                    category__name__icontains=term) | Q(item_type__name__icontains=term)

        return Response({"error": "No search query provided."}, status=200)

class EventsView(APIView):
    def get(self, request):
        eventsDetails = Events.objects.all().order_by("-id")
        try:
            if eventsDetails is None:
                return Response({"error": 'No event details found'}, status=404)

            eventsDetailsSerializer = EventsSerializer(
                eventsDetails, many=True,
            )
            return Response(
                {
                    "title": "Events",
                    "events_details": eventsDetailsSerializer.data
                },
                status=200,
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)
        

class singleEventView(APIView):
    def get(self, request, id):
        singleEventDetails = Events.objects.filter(id=id).first()
        try:
            if singleEventDetails is None:
                return Response({"error": 'No event details found'}, status=404)

            eventsDetailsSerializer = EventsSerializer(
                singleEventDetails,
            )
            return Response(
                {
                    "event_details": eventsDetailsSerializer.data
                },
                status=200,
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)



class MissionAndVisionView(APIView):
    def get(self, request):
        missionAndVision = MissionAndVision.objects.all().order_by("id")
        try:
            missionAndVisionSerializer = MissionAndVisionSerializer(
                missionAndVision, many=True
            )
            return Response(
                {
                    "mission_and_vision": (
                        missionAndVisionSerializer.data
                    ),
                },
                status=200,
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)



class WhyUsView(APIView):
    def get(self, request):
        whyUsStrength = WhyUsStrength.objects.first()
        whyUs = WhyUs.objects.all().order_by("id")
        try:
            whyUsStrengthSerializer = WhyUsStrengthSerializer(
                whyUsStrength
            )
            whyUsSerializer = WhyUsSerializer(
                whyUs, many=True
            )
            return Response(
                {
                    "why_us_strength": (
                        whyUsStrengthSerializer.data
                        if whyUsStrengthSerializer.data
                        else None
                    ),
                    "why_us": (
                        whyUsSerializer.data
                        if whyUsSerializer.data
                        else []
                    ),
                },
                status=200,
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)



class BlogDetailsView(APIView):
    def get(self, request):
        blogDetails = Blog.objects.all().order_by("-id")
        try:
            blogDetailsSerializer = BlogSerializer(
                blogDetails, many=True)
            return Response(
                {
                    "blog": (
                        blogDetailsSerializer.data
                    ),
                },
                status=200,
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)



class GalleryPageView(APIView):
    def get(self, request):
        galleryImages = GalleryImage.objects.all().order_by("-id")
        galleryVideo = GalleryVideo.objects.all().order_by("-id")
        try:
            galleryImageSerializer = GalleryImageSerializer(
                galleryImages, many=True)

            galleryVideoSerializer = GalleryVideoSerializer(
                galleryVideo, many=True)
            return Response(
                {
                    "gallery_image": (
                        galleryImageSerializer.data
                    ),
                    "gallery_video": (
                        galleryVideoSerializer.data
                    ),
                },
                status=200,
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)



class TexferPageView(APIView):
    def get(self, request):
        texfer = Texfer.objects.first()
        try:
            texferSerializer = TexferSerializer(
                texfer)
            return Response(
                {
                    "texfer": (
                        texferSerializer.data
                    ),
                },
                status=200,
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)


class ContactUsRequestView(APIView):
    def post(self, request):
        contactUsRequestSerializer = ContactUsRequestSerializer(
            data=request.data)
        try:
            if contactUsRequestSerializer.is_valid(raise_exception=True):
                contactUsRequestSerializer.save()
                return Response(
                    {
                        "message": "Submitted Successfully", "contact_us_request_details": contactUsRequestSerializer.data,
                    },
                    status=200,
                )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Please try again"}, status=500)


class ContactUsDetailsView(APIView):
    def get(self, request):
        contactUs = Setting.objects.first()
        try:
            contactUsDetailsSerializer = SettingSerializer(
                contactUs)
            return Response(
                {
                    "contact_us_details": (
                        contactUsDetailsSerializer.data
                    ),
                },
                status=200,
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)


class CertificationView(APIView):
    def get(self, request):

        try:
            certificates = Certificate.objects.all().order_by("-id")
            certificateSerializer = CertificateSerializer(
                certificates, many=True
            )

            certificatePageContent = CertificatePageContent.objects.first()
            certificatePageContentSerializer = CertificatePageContentSerializer(
                certificatePageContent
            )

            return Response(
                {
                    "certificates": certificateSerializer.data,
                    "certificate_page_content": certificatePageContentSerializer.data
                },
                status=200,
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Something went wrong, please try again."}, status=500)



class RequestCallbackView(APIView):
    def post(self, request):
        try:
            name = request.data.get("name")
            email = request.data.get("email")
            country = request.data.get("country")
            phone = request.data.get("phone")
            message = request.data.get("message")
            countryCode = request.data.get("countryCode")

            requestCallback = RequestCallback.objects.create(
                name=name,
                email=email,
                country=country,
                phone=phone,
                message=message,
                countryCode=countryCode,
            )

            return Response({'message': 'We will connect with you soon.'}, status=200)
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)


class PrivacyPolicyView(APIView):
    def get(self, request):
        privacyPolicyDetails = PrivacyPolicy.objects.first()

        try:
            privacyPolicyDetailsSerializer = PrivacyPolicySerializer(
                privacyPolicyDetails,
            )
            return Response(
                {
                    "privacyPolicy_details": privacyPolicyDetailsSerializer.data
                },
                status=200,
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)


class TermsAndConditionsView(APIView):
    def get(self, request):
        termsAndConditionsDetails = TermsAndConditions.objects.first()

        try:
            termsAndConditionsDetailsSerializer = TermsAndConditionsSerializer(
                termsAndConditionsDetails,
            )
            return Response(
                {
                    "termsAndConditions_details": termsAndConditionsDetailsSerializer.data
                },
                status=200,
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)


"""
# Added by - Ashlekh on 15-03-2025
# Reason - API to get details of Vision, Mission, Objective, Core value page
"""
class VisionDetailsView(APIView):
    def get(self, request):
        vision_details = Vision.objects.first()

        try:
            vision_details_serializer = VisionSerializer(
                vision_details,
            )
            return Response(
                {
                    "vision_details": vision_details_serializer.data
                },
                status=200,
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class MissionDetailsView(APIView):
    def get(self, request):
        mission_details = Mission.objects.first()

        try:
            mission_details_serializer = MissionSerializer(mission_details)
            return Response(
                {
                    "mission_details": mission_details_serializer.data
                },
                status=200,
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class ObjectiveDetailsView(APIView):
    def get(self, request):
        objective_details = Objective.objects.first()

        try:
            objective_details_serializer = ObjectiveSerializer(objective_details)
            return Response(
                {
                    "objective_details": objective_details_serializer.data
                },
                status=200,
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class CoreValueDetailsView(APIView):
    def get(self, request):
        core_value_details = CoreValue.objects.first()

        try:
            core_value_details_serializer = CoreValueSerializer(core_value_details)
            return Response(
                {
                    "core_value_details": core_value_details_serializer.data
                },
                status=200,
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)
        
class CampusDetailsView(APIView):
    def get(self, request):
        campus_details = Campus.objects.first()

        try:
            campus_details_serializer = CampusSerializer(campus_details)
            return Response(
                {
                    "campus_details": campus_details_serializer.data
                },
                status=200,
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)
        
class SeminarHallDetailsView(APIView):
    def get(self, request):
        seminar_hall_details = SeminarHall.objects.first()

        try:
            seminar_hall_details_serializer = SeminarHallSerializer(seminar_hall_details)
            return Response(
                {
                    "seminar_hall_details": seminar_hall_details_serializer.data
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class CanteenDetailsView(APIView):
    def get(self, request):
        canteen_details = Canteen.objects.first()

        try:
            canteen_details_serializer = CanteenSerializer(canteen_details)
            return Response(
                {
                    "canteen_details": canteen_details_serializer.data
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class SportDetailsView(APIView):
    def get(self, request):
        sport_details = Sport.objects.first()

        try:
            sport_details_serializer = SportSerializer(sport_details)
            return Response(
                {
                    "sport_details": sport_details_serializer.data
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class PrincipalDeskDetailsView(APIView):
    def get(self, request):
        principal_desk_details = PrincipalDesk.objects.first()

        try:
            principal_desk_details_serializer = PrincipalDeskSerializer(principal_desk_details)
            return Response(
                {
                    "principal_desk_details": principal_desk_details_serializer.data
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class ManagementDetailsView(APIView):
    def get(self, request):
        management_details = Management.objects.first()
        # Added by - Ashlekh on 12-04-2025
        # Reason - To get details of Management Team
        management_team = ManagementTeam.objects.all().order_by("id")
        # End of code - Ashlekh on 12-04-2025
        # Reason - To get details of Management Team
        try:
            management_details_serializer = ManagementSerializer(management_details)
            # Added by - Ashlekh on 12-04-2025
            # Reason - To serialize Management Team
            management_team_serializer = ManagementTeamSerializer(management_team, many=True)
            # End of code - Ashlekh on 12-04-2025
            # Reason - To serialize Management Team
            return Response(
                {
                    "management_details": management_details_serializer.data,
                    # Added by - Ashlekh on 12-04-2025
                    # Reason - To send Mangement Team details in response
                    "management_team_details": management_team_serializer.data,
                    # End of code - Ashlekh on 12-04-2025
                    # Reason - To send Management Team details in response
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class AdministrativeStaffDetailsView(APIView):
    def get(self, request):
        administrative_staff_details = AdministrativeStaff.objects.first()
        # Added by - Ashlekh on 14-04-2025
        # Reason - To get details of Administrative Member
        administrative_member_details = AdministrativeMember.objects.all().order_by("id")
        # End of code - Ashlekh on 14-04-2025
        # Reason - To get details of Administrative Member
        try:
            # Added by - Ashlekh on 14-04-2025
            # Reason - To serialize Administrative Member
            administrative_member_details_serializer = AdministrativeMemberSerializer(administrative_member_details, many=True)
            # End of code - Ashlekh on 14-04-2025
            # Reason - To serialize Administrative Member
            administrative_staff_details_serializer = AdministrativeStaffSerializer(administrative_staff_details)
            return Response(
                {
                    "administrative_staff_details": administrative_staff_details_serializer.data,
                    # Added by - Ashlekh on 14-04-2025
                    # Reason - To send Administrative Member Details in response
                    "administrative_member_details": administrative_member_details_serializer.data,
                    # End of code - Ashlekh on 14-04-2025
                    # Reason - To send Administrative Member Details in response
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class OtherStaffMembersDetailsView(APIView):
    def get(self, request):
        other_staff_members_details = OtherStaffMember.objects.first()
        # Added by - Ashlekh on 15-04-2025
        # Reason - To get details of OtherStaffMembersList
        other_staff_members_list_details = OtherStaffMembersList.objects.all().order_by("id")
        # End of code - Ashlekh on 15-04-2025
        # Reason - To get details of OtherStaffMembersList
        try:
            other_staff_members_details_serializer = OtherStaffMemberSerializer(other_staff_members_details)
            # Added by - Ashlekh on 15-04-2025
            # Reason - To serialize OtherStaffMembersList
            other_staff_members_list_details_serializer = OtherStaffMemberListSerializer(other_staff_members_list_details, many=True)
            # End of code - Ashlekh on 15-04-2025
            # Reason - To serialize OtherStaffMembersList
            return Response(
                {
                    "other_staff_members_details": other_staff_members_details_serializer.data,
                    # Added by - Ashlekh on 15-04-2025
                    # Reason - To send Other Staff Member List in response
                    "other_staff_members_list_details": other_staff_members_list_details_serializer.data,
                    # End of code - Ashlekh on 15-04-2025
                    # Reason - To send Other Staff Member List in response
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)
"""
# End of code - Ashlekh on 15-03-2025
# Reason - API to get details of Vision, Mission, Objective, Core value page
"""

"""
# Added by - Ashlekh on 22-03-2025
# Reason - API to get details of different Academics pages
"""
class CommerceDetailsView(APIView):
    def get(self, request):
        commerce_details = Commerce.objects.first()
        # Added by - Ashlekh on 19-04-2025
        # Reason - To get details of Commerce faculty member
        commerce_faculty_table_details = CommerceFacultyTable.objects.all().order_by("id")
        # End of code - Ashlekh on 19-04-2025
        # Reason - To get details of Commerce faculty member
        try:
            commerce_details_serializer = CommerceSerializer(commerce_details)
            # Added by - Ashlekh on 19-04-2025
            # Reason - To serialize Commerce faculty member
            commerce_faculty_table_details_serializer = CommerceFacultyTableSerializer(commerce_faculty_table_details, many=True)
            # End of code - Ashlekh on 19-04-2025
            # Reason - To serialize Commerce faculty member
            return Response(
                {
                    "commerce_details": commerce_details_serializer.data,
                    # Added by - Ashlekh on 19-04-2025
                    # Reason - To send commerce faculty details in response
                    "commerce_faculty_details": commerce_faculty_table_details_serializer.data,
                    # End of code - Ashlekh on 19-04-2025
                    # Reason - To send commerce faculty details in response
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class ComputerDetailsView(APIView):
    def get(self, request):
        computer_details = Computer.objects.first()
        # Added by - Ashlekh on 19-04-2025
        # Reason - To get details of Computer Faculty Table
        computer_faculty_table_details = ComputerFacultyTable.objects.all().order_by("id")
        # End of code - Ashlekh on 19-04-2025
        # Reason - To get details of Computer Faculty Table
        try:
            computer_details_serializer = ComputerSerializer(computer_details)
            # Added by - Ashlekh on 19-04-2025
            # Reason - To serialize computer faculty table detail
            computer_faculty_table_details_serializer = CommerceFacultyTableSerializer(computer_faculty_table_details, many=True)
            # End of code - Ashlekh on 19-04-2025
            # Reason - To serialize computer faculty table detail
            return Response(
                {
                    "computer_details": computer_details_serializer.data,
                    # Added by - Ashlekh on 19-04-2025
                    # Reason - To send data in computer faculty table details in response
                    "computer_faculty_table_details": computer_faculty_table_details_serializer.data,
                    # End of code - Ashlekh on 19-04-2025
                    # Reason - To send data in computer faculty table details in response
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class CommunicationDetailsView(APIView):
    def get(self, request):
        communication_details = Communication.objects.first()
        # Added by - Ashlekh on 19-04-2025
        # Reason - To get details of Communication Faculty Table
        communication_faculty_table_details = CommunicationFacultyTable.objects.all().order_by("id")
        # End of code - Ashlekh on 19-04-2025
        # Reason - To get details of Communication Faculty Table
        try:
            communication_details_serializer = CommunicationSerializer(communication_details)
            # Added by - Ashlekh on 19-04-2025
            # Reason - To serialize communication faculty table
            communication_faculty_table_details_serializer = CommunicationFacultyTableSerializer(communication_faculty_table_details, many=True)
            # End of code - Ashlekh on 19-04-2025
            # Reason - To serialize communication faculty table
            return Response(
                {
                    "communication_details": communication_details_serializer.data,
                    # Added by - Ashlekh on 19-04-2025
                    # Reason - To send communication faculty table in response
                    "communication_faculty_table_details": communication_faculty_table_details_serializer.data,
                    # End of code - Ashlekh on 19-04-2025
                    # Reason - To send communication faculty table in response
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class EducationDetailsView(APIView):
    def get(self, request):
        education_details = Education.objects.first()
        # Added by - Ashlekh on 19-04-2025
        # Reason - To get details of Education Faculty Table
        education_faculty_table_details = EducationFacultyTable.objects.all().order_by("id")
        # End of code - Ashlekh on 19-04-2025
        # Reason - To get details of Education Faculty Table
        try:
            education_details_serializer = EducationSerializer(education_details)
            # Added by - Ashlekh on 19-04-2025
            # Reason - To serialize Education Faculty Table
            education_faculty_table_details_serializer = EducationFacultyTableSerializer(education_faculty_table_details, many=True)
            # End of code - Ashlekh on 19-04-2025
            # Reason - To serialize Education Faculty Table
            return Response(
                {
                    "education_details": education_details_serializer.data,
                    # Added by - Ashlekh on 19-04-2025
                    # Reason - To send Education Faculty Table data in response
                    "education_faculty_table_details": education_faculty_table_details_serializer.data,
                    # End of code - Ashlekh on 19-04-2025
                    # Reason - To send Education Faculty Table data in response
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class AcademicsManagementDetailsView(APIView):
    def get(self, request):
        academics_management_details = AcademicsManagement.objects.first()
        # Added by - Ashlekh on 18-04-2025
        # Reason - To get details of Academic Management Table
        academic_management_table_details = AcademicManagementTable.objects.all().order_by("id")
        # End of code - Ashlekh on 18-04-2025
        # Reason - To get details of Academic Management Table
        try:
            academics_management_details_serializer = AcademicsManagementSerializer(academics_management_details)
            # Added by - Ashlekh on 18-04-2025
            # Reason - To serialize Academic Management Table
            academic_management_table_serializer = AcademicManagementTableSerializer(academic_management_table_details, many=True)
            # End of code - Ashlekh on 18-04-2025
            # Reason - To serialize Academic Managment Table
            return Response(
                {
                    "academics_management_details": academics_management_details_serializer.data,
                    # Added by - Ashlekh on 18-04-2025
                    # Reason - To send academic management table data in response
                    "academic_management_table_details": academic_management_table_serializer.data,
                    # End of code - Ashlekh on 18-04-2025
                    # Reason - To send academic management table data in response
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)
"""
# End of code - Ashlekh on 22-03-2025
# Reason - API to get details of different Academics pages
"""

"""
# Added by - Ashlekh on 25-03-2025
# Reason - API to get details of different Academics pages
"""
class CoursesOfferedDetailsView(APIView):
    def get(self, request):
        courses_offered_details = CoursesOffered.objects.first()
        course = Course.objects.all().order_by("id")
        try:
            courses_offered_details_serializer = CoursesOfferedSerializer(courses_offered_details)
            course_serializer = CourseSerializer(course, many=True)
            return Response(
                {
                    "courses_offered_details": courses_offered_details_serializer.data,
                    "course": course_serializer.data,
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class AdmissionProcessDetailsView(APIView):
    def get(self, request):
        admission_process_details = AdmissionProcess.objects.first()

        try:
            admission_process_details_serializer = AdmissionProcessSerializer(admission_process_details)
            return Response(
                {
                    "admission_process_details": admission_process_details_serializer.data
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class RulesAndRegulationDetailsView(APIView):
    def get(self, request):
        rules_and_regulation_details = RulesAndRegulation.objects.first()

        try:
            rules_and_regulation_details_serializer = RulesAndRegulationSerializer(rules_and_regulation_details)
            return Response(
                {
                    "rules_and_regulation_details": rules_and_regulation_details_serializer.data
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)
"""
# End of code - Ashlekh on 25-03-2025
# Reason - API to get details of different Academics pages
"""

"""
# Added by - Ashlekh on 25-03-2025
# Reason - API to get detail of Walk-in Advertisement, Strategies, Independence Day And Republic Day, NCTE Portal and Anti Ragging
"""
class WalkinAdvertisementDetailsView(APIView):
    def get(self, request):
        walkin_advertisement_details = WalkinAdvertisement.objects.first()

        try:
            walkin_advertisement_details_serializer = WalkinAdvertisementSerializer(walkin_advertisement_details)
            return Response(
                {
                    "walkin_advertisement_details": walkin_advertisement_details_serializer.data
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)


class StrategiesDetailsView(APIView):
    def get(self, request):
        strategies_details = Strategies.objects.first()

        try:
            strategies_details_serializer = StrategiesSerializer(strategies_details)
            return Response(
                {
                    "strategies_details": strategies_details_serializer.data
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)


class IndependenceDayAndRepublicDayDetailsView(APIView):
    def get(self, request):
        independence_day_and_republic_day_details = IndependenceDayAndRepublicDay.objects.first()

        try:
            independence_day_and_republic_day_details_serializer = IndependenceDayAndRepublicDaySerializer(independence_day_and_republic_day_details)
            return Response(
                {
                    "independence_day_and_republic_day_details": independence_day_and_republic_day_details_serializer.data
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)


class NCTEPortalDetailsView(APIView):
    def get(self, request):
        ncte_portal_details = NCTEPortal.objects.first()

        try:
            ncte_portal_details_serializer = NCTEPortalSerializer(ncte_portal_details)
            return Response(
                {
                    "ncte_portal_details": ncte_portal_details_serializer.data
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)


class AntiRaggingDetailsView(APIView):
    def get(self, request):
        anti_ragging_details = AntiRagging.objects.first()

        try:
            anti_ragging_details_serializer = AntiRaggingSerializer(anti_ragging_details)
            return Response(
                {
                    "anti_ragging_details": anti_ragging_details_serializer.data
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)
"""
# End of code - Ashlekh on 25-03-2025
# Reason - API to get detail of Walk-in Advertisement, Strategies, Independence Day And Republic Day, NCTE Portal and Anti Ragging
"""

"""
# Added by - Ashlekh on 26-03-2025
# Reason - API to get detail of Under section 28, Under section 6, Campus Placement
"""
class UnderSection28DetailsView(APIView):
    def get(self, request):
        under_section_28_details = UnderSection28.objects.first()

        try:
            under_section_28_details_serializer = UnderSection28Serializer(under_section_28_details)
            return Response(
                {
                    "under_section_28_details": under_section_28_details_serializer.data
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class UnderSection6DetailsView(APIView):
    def get(self, request):
        under_section_6_details = UnderSection6.objects.first()

        try:
            under_section_6_details_serializer = UnderSection6Serializer(under_section_6_details)
            return Response(
                {
                    "under_section_6_details": under_section_6_details_serializer.data
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class CampusPlacementDetailsView(APIView):
    def get(self, request):
        campus_placement_details = CampusPlacement.objects.first()

        try:
            campus_placement_details_serializer = CampusPlacementSerializer(campus_placement_details)
            return Response(
                {
                    "campus_placement_details": campus_placement_details_serializer.data
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)
"""
# End of code - Ashlekh on 26-03-2025
# Reason - API to get detail of Under section 28, Under section 6, Campus Placement
"""

"""
# Added by - Ashlekh on 26-03-2025
# Reason - API to get details of different IQAC pages
"""
class CompositionOfIQACDetailsView(APIView):
    def get(self, request):
        composition_of_iqac_details = CompositionOfIQAC.objects.first()

        try:
            composition_of_iqac_details_serializer = CompositionOfIQACSerializer(composition_of_iqac_details)
            return Response(
                {
                    "composition_of_iqac_details": composition_of_iqac_details_serializer.data
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class MinutesOfMeetingDetailsView(APIView):
    def get(self, request):
        minutes_of_meeting_details = MinutesOfMeeting.objects.first()

        try:
            minutes_of_meeting_details_serializer = MinutesOfMeetingSerializer(minutes_of_meeting_details)
            return Response(
                {
                    "minutes_of_meeting_details": minutes_of_meeting_details_serializer.data
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class ActionTakenReportDetailsView(APIView):
    def get(self, request):
        action_taken_report_details = ActionTakenReport.objects.first()

        try:
            action_taken_report_details_serializer = ActionTakenReportSerializer(action_taken_report_details)
            return Response(
                {
                    "action_taken_report_details": action_taken_report_details_serializer.data
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class SSRAndIQACDetailsView(APIView):
    def get(self, request):
        ssr_and_iqac_details = SSRAndIQAC.objects.first()
        # Added by - Ashlekh on 11-04-2025
        # Reason - To get SSRAndIQACLink details
        ssr_and_iqac_document = SSRAndIQACDocument.objects.all().order_by("-id")
        # End of code - Ashlekh on 11-04-2025
        # Reason - To get SSRAndIQACLink details
        try:
            ssr_and_iqac_details_serializer = SSRAndIQACSerializer(ssr_and_iqac_details)
            # Added by - Ashlekh on 11-04-2025
            # Reason - To serialize SSRAndIQACLink
            ssr_and_iqac_document_serializer = SSRAndIQACDocumentSerializer(ssr_and_iqac_document, many=True)
            # End of code - Ashlekh on 11-04-2025
            # Reason - To serialize SSRAndIQACLink
            return Response(
                {
                    "ssr_and_iqac_details": ssr_and_iqac_details_serializer.data,
                    # Added by - Ashlekh on 11-04-2025
                    # Reason - To get SSR And IQAC Link Details
                    "ssr_and_iqac_document_details": ssr_and_iqac_document_serializer.data,
                    # End of code - Ashlekh on 11-04-2025
                    # Reason - To get SSR And IQAC Link Details
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)
"""
# End of code - Ashlekh on 26-03-2025
# Reason - API to get details of different IQAC pages
"""

"""
# Added by - Ashlekh on 26-03-2025
# Reason - API to get details of Event/Activity pages
"""
class WelcomeAndFarewellDetailsView(APIView):
    def get(self, request):
        welcome_and_farewell_details = WelcomeAndFarewell.objects.first()

        try:
            welcome_and_farewell_details_serializer = WelcomeAndFarewellSerializer(welcome_and_farewell_details)
            return Response(
                {
                    "welcome_and_farewell_details": welcome_and_farewell_details_serializer.data
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class JazzDayDetailsView(APIView):
    def get(self, request):
        jazz_day_details = JazzDay.objects.first()

        try:
            jazz_day_details_serializer = JazzDaySerializer(jazz_day_details)
            return Response(
                {
                    "jazz_day_details": jazz_day_details_serializer.data
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class SportsActivitiesDetailsView(APIView):
    def get(self, request):
        sports_activities_details = SportsActivities.objects.first()

        try:
            sports_activities_details_serializer = SportsActivitiesSerializer(sports_activities_details)
            return Response(
                {
                    "sports_activities_details": sports_activities_details_serializer.data
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class AnnualDayDetailsView(APIView):
    def get(self, request):
        annual_day_details = AnnualDay.objects.first()

        try:
            annual_day_details_serializer = AnnualDaySerializer(annual_day_details)
            return Response(
                {
                    "annual_day_details": annual_day_details_serializer.data
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class TripAndPicnicDetailsView(APIView):
    def get(self, request):
        trip_and_picnic_details = TripAndPicnic.objects.first()

        try:
            trip_and_picnic_details_serializer = TripAndPicnicSerializer(trip_and_picnic_details)
            return Response(
                {
                    "trip_and_picnic_details": trip_and_picnic_details_serializer.data
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class SeminarAndWorkshopDetailsView(APIView):
    def get(self, request):
        seminar_and_workshop_details = SeminarAndWorkshop.objects.first()

        try:
            seminar_and_workshop_details_serializer = SeminarAndWorkshopSerializer(seminar_and_workshop_details)
            return Response(
                {
                    "seminar_and_workshop_details": seminar_and_workshop_details_serializer.data
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class ExtensionActivitiesDetailsView(APIView):
    def get(self, request):
        extension_activities_details = ExtensionActivities.objects.first()

        try:
            extension_activities_details_serializer = ExtensionActivitiesSerializer(extension_activities_details)
            return Response(
                {
                    "extension_activities_details": extension_activities_details_serializer.data
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class MiscellaneousDetailsView(APIView):
    def get(self, request):
        miscellaneous_details = Miscellaneous.objects.first()
        titles = MiscellaneousTitle.objects.all().order_by("id")
        result = []
        try:
            miscellaneous_details_serializer = MiscellaneousSerializer(miscellaneous_details)
            # for title in titles:
            #     image_urls = [image.image.url for image in title.miscellaneousimage_set.all()]
            #     result.append({ "title": title.title, "images": image_urls })
            for title in titles:
                image_urls = []
                for image in title.miscellaneousimage_set.all():
                    image_urls.append({
                        "title_id": image.title_id.id,
                        "image_url": image.image.url
                    })
                
                result.append({
                    "title_id": title.id,
                    "title": title.title,
                    "images": image_urls
                })
            return Response(
                {
                    "miscellaneous_details": miscellaneous_details_serializer.data,
                    "miscellaneous_title_and_image": result,
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)
"""
# End of code - Ashlekh on 26-03-2025
# Reason - API to get details of Event/Activity pages
"""

"""
# Added by - Ashlekh on 27-03-2025
# Reason - API to get details of Career guidance & Placement, Research, Science Club, Community Service Lab, Cultural Communities, Discipline, Eco Club, Feedback Cell, UGC Cell, Composition of Cells
"""
class AntiSexualHarrasmentDetailsView(APIView):
    def get(self, request):
        try:
            details = AntiSexualHarrasment.objects.first()
            serializer = AntiSexualHarrasmentSerializer(details)
            return Response({"anti_sexual_harrasment_details": serializer.data}, status=200)
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class CareerGuidanceAndPlacementDetailsView(APIView):
    def get(self, request):
        try:
            details = CareerGuidanceAndPlacement.objects.first()
            serializer = CareerGuidanceAndPlacementSerializer(details)
            return Response({"career_guidance_and_placement_details": serializer.data}, status=200)
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class ResearchDetailsView(APIView):
    def get(self, request):
        try:
            details = Research.objects.first()
            serializer = ResearchSerializer(details)
            return Response({"research_details": serializer.data}, status=200)
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class ScienceClubDetailsView(APIView):
    def get(self, request):
        try:
            details = ScienceClub.objects.first()
            serializer = ScienceClubSerializer(details)
            return Response({"science_club_details": serializer.data}, status=200)
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class CommunityServiceLabDetailsView(APIView):
    def get(self, request):
        try:
            details = CommunityServiceLab.objects.first()
            serializer = CommunityServiceLabSerializer(details)
            return Response({"community_service_lab_details": serializer.data}, status=200)
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class CulturalCommunitiesDetailsView(APIView):
    def get(self, request):
        try:
            details = CulturalCommunities.objects.first()
            serializer = CulturalCommunitiesSerializer(details)
            return Response({"cultural_communities_details": serializer.data}, status=200)
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class DisciplineDetailsView(APIView):
    def get(self, request):
        try:
            details = Discipline.objects.first()
            serializer = DisciplineSerializer(details)
            return Response({"discipline_details": serializer.data}, status=200)
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class EcoClubDetailsView(APIView):
    def get(self, request):
        try:
            details = EcoClub.objects.first()
            serializer = EcoClubSerializer(details)
            return Response({"eco_club_details": serializer.data}, status=200)
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class FeedbackCellDetailsView(APIView):
    def get(self, request):
        try:
            details = FeedbackCell.objects.first()
            serializer = FeedbackCellSerializer(details)
            return Response({"feedback_cell_details": serializer.data}, status=200)
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class UGCCellDetailsView(APIView):
    def get(self, request):
        try:
            details = UGCCell.objects.first()
            serializer = UGCCellSerializer(details)
            return Response({"ugc_cell_details": serializer.data}, status=200)
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class CompositionOfCellDetailsView(APIView):
    def get(self, request):
        try:
            details = CompositionOfCell.objects.first()
            serializer = CompositionOfCellSerializer(details)
            return Response({"composition_of_cell_details": serializer.data}, status=200)
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)
"""
# End of code - Ashlekh on 27-03-2025
# Reason - API to get details of Career guidance & Placement, Research, Science Club, Community Service Lab, Cultural Communities, Discipline, Eco Club, Feedback Cell, UGC Cell, Composition of Cells
"""

"""
# Added by - Ashlekh on 29-03-2025
# Reason - API to get details of Academic calendar
"""
class AcademicCalendarDetailsView(APIView):
    def get(self, request):
        academic_calendar = AcademicCalendar.objects.first()
        academic_session = AcademicSession.objects.all().order_by("-id")

        try:
            academic_calendar_serializer = AcademicCalendarSerializer(academic_calendar)
            academic_session_serializer = AcademicSessionSerializer(academic_session, many=True)
            return Response(
                {
                    "academic_calendar_details": academic_calendar_serializer.data,
                    "academic_session_details": academic_session_serializer.data,
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)
"""
# End of code - Ashlekh on 29-03-2025
# Reason - API to get details of Academic calendar
"""

"""
# Added by - Ashlekh on 29-03-2025
# Reason - API to get details of Alumni page
"""
class AlumniDetailsView(APIView):
    def get(self, request):
        alumni_details = AlumniAssociation.objects.first()
        alumni_members = AlumniMember.objects.all().order_by("id")
        try:
            alumni_details_serializer = AlumniAssociationSerializer(alumni_details)
            alumni_members_serializer = AlumniMemberSerializer(alumni_members, many=True)
            return Response(
                {
                    "alumni_details": alumni_details_serializer.data,
                    "alumni_member_details": alumni_members_serializer.data,
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)
"""
# End of code - Ashlekh on 29-03-2025
# Reason - API to get details of Alumni page
"""

"""
# Added by - Ashlekh on 31-03-2025
# Reason - API to get details of Student Union & Important Links pages
"""
class StudentUnionDetailsView(APIView):
    def get(self, request):
        student_union = StudentUnion.objects.first()
        student_union_details = StudentUnionDetail.objects.all().order_by("id")
        try:
            student_union_serializer = StudentUnionSerializer(student_union)
            student_union_details_serializer = StudentUnionDetailSerializer(student_union_details, many=True)
            return Response(
                {
                    "student_union": student_union_serializer.data,
                    "student_union_details": student_union_details_serializer.data,
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class ImportantLinkDetailsView(APIView):
    def get(self, request):
        important_link = ImportantLink.objects.first()
        important_link_table = ImportantLinkTable.objects.all().order_by("id")
        try:
            important_link_serializer = ImportantLinkSerializer(important_link)
            important_link_table_serializer = ImportantLinkTableSerializer(important_link_table, many=True)
            return Response(
                {
                    "important_link": important_link_serializer.data,
                    "important_link_table": important_link_table_serializer.data,
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)
"""
# End of code - Ashlekh on 31-03-2025
# Reason - API to get details of Student Union & Important Links pages
"""

"""
# Added by - Ashlekh on 01-04-2025
# Reason - API to post details of Alumni
"""
class AlumniRegistrationRequestView(APIView):
    def post(self, request):
        alumni_registration_serializer = AlumniRegistrationRequestSerializer(
            data=request.data)
        try:
            if alumni_registration_serializer.is_valid(raise_exception=True):
                alumni_registration_serializer.save()
                return Response(
                    {
                        "message": "Submitted Successfully", "alumni_registration_details": alumni_registration_serializer.data,
                    },
                    status=200,
                )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Please try again"}, status=500)
"""
# End of code - Ashlekh on 01-04-2025
# Reason - API to post details of Alumni
"""

"""
# Added by - Ashlekh on 01-04-2025
# Reason - API to get details of Alumni
"""
class AlumniRegistrationDetailsView(APIView):
    def get(self, request):
        alumni_registration_detail = AlumniRegistrationDetail.objects.first()
        try:
            alumni_registration_detail_serializer = AlumniRegistrationDetailSerializer(alumni_registration_detail)
            return Response(
                {
                    "alumni_registration_detail": alumni_registration_detail_serializer.data,
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)
"""
# End of code - Ashlekh on 01-04-2025
# Reason - API to get details of Alumni
"""

"""
# Added by - Ashlekh on 01-04-2025
# Reason - API to get details of Admission Enquiry
"""
class AdmissionEnquiryDetailsView(APIView):
    def get(self, request):
        admission_enquiry_detail = AdmissionEnquiryDetail.objects.first()
        try:
            admission_enquiry_detail_serializer = AdmissionEnquiryDetailSerializer(admission_enquiry_detail)
            return Response(
                {
                    "admission_enquiry_detail": admission_enquiry_detail_serializer.data,
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)
        
class AdmissionEnquiryRequestDetailsView(APIView):
    def post(self, request):
        admission_enquiry_request_serializer = AdmissionEnquiryRequestSerializer(
            data=request.data)
        try:
            if admission_enquiry_request_serializer.is_valid(raise_exception=True):
                admission_enquiry_request_serializer.save()
                return Response(
                    {
                        "message": "Submitted Successfully", "admission_enquiry_request_detail": admission_enquiry_request_serializer.data,
                    },
                    status=200,
                )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Please try again"}, status=500)
"""
# End of code - Ashlekh on 01-04-2025
# Reason - API to get details of Admission Enquiry
"""

"""
# Added by - Ashlekh on 02-04-2025
# Reason - API to get details of footer
"""
class FooterDetailsView(APIView):
    def get(self, request):
        footer_link_detail = FooterLink.objects.all().order_by("id")
        try:
            footer_link_detail_serializer = FooterLinkSerializer(footer_link_detail, many=True)
            return Response(
                {
                    "footer_link_detail": footer_link_detail_serializer.data,
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)
"""
# End of code - Ashlekh on 02-04-2025
# Reason - API to get details of footer
"""

"""
# Added by - Ashlekh on 03-04-2025
# Reason - API to get details of Library Events
"""
class LibraryEventDetailsView(APIView):
    def get(self, request):
        library_event_detail = LibraryEvent.objects.first()
        try:
            library_event_detail_serializer = LibraryEventSerializer(library_event_detail)
            return Response(
                {
                    "library_event_detail": library_event_detail_serializer.data,
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)
"""
# End of code - Ashlekh on 03-04-2025
# Reason - API to get details of Library Events
"""

"""
# Added by - Ashlekh on 15-04-2025
# Reason - API to get details of different pages
"""
class GravienceDetailsView(APIView):
    def get(self, request):
        gravience_detail = Gravience.objects.first()
        try:
            gravience_detail_serializer = GravienceSerializer(gravience_detail)
            return Response(
                {
                    "gravience_detail": gravience_detail_serializer.data,
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)
        
class WomenCellDetailsView(APIView):
    def get(self, request):
        women_cell_detail = WomenCell.objects.first()
        try:
            women_cell_detail_serializer = WomenCellSerializer(women_cell_detail)
            return Response(
                {
                    "women_cell_detail": women_cell_detail_serializer.data,
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class ScholarshipDetailsView(APIView):
    def get(self, request):
        scholarship_detail = Scholarship.objects.first()
        try:
            scholarship_detail_serializer = ScholarshipSerializer(scholarship_detail)
            return Response(
                {
                    "scholarship_detail": scholarship_detail_serializer.data,
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class NSSDetailsView(APIView):
    def get(self, request):
        nss_detail = NSS.objects.first()
        try:
            nss_detail_serializer = NSSSerializer(nss_detail)
            return Response(
                {
                    "nss_detail": nss_detail_serializer.data,
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class ArtAndCraftDetailsView(APIView):
    def get(self, request):
        art_and_craft_detail = ArtAndCraft.objects.first()
        try:
            art_and_craft_serializer = ArtAndCraftSerializer(art_and_craft_detail)
            return Response(
                {
                    "art_and_craft_detail": art_and_craft_serializer.data,
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class CurriculumDevelopmentDetailsView(APIView):
    def get(self, request):
        curriculum_development_detail = CurriculumDevelopment.objects.first()
        try:
            curriculum_serializer = CurriculumDevelopmentSerializer(curriculum_development_detail)
            return Response(
                {
                    "curriculum_development_detail": curriculum_serializer.data,
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class MusicDetailsView(APIView):
    def get(self, request):
        music_detail = Music.objects.first()
        try:
            music_serializer = MusicSerializer(music_detail)
            return Response(
                {
                    "music_detail": music_serializer.data,
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)

class SportClubDetailsView(APIView):
    def get(self, request):
        sport_club_detail = SportClub.objects.first()
        try:
            sport_club_serializer = SportClubSerializer(sport_club_detail)
            return Response(
                {
                    "sport_club_detail": sport_club_serializer.data,
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)
"""
# End of code - Ashlekh on 03-04-2025
# Reason - API to get details of different pages
"""

"""
# Added by - Ashlekh on 17-04-2025
# Reason - API to get miscellaneous images
"""
class MiscellaneousImagesView(APIView):
    def get(self, request):
        title_id = request.query_params.get('title_id')
        miscellaneous_image = MiscellaneousImage.objects.filter(title_id=title_id).order_by("id")
        try:
            miscellaneous_image_serializer = MiscellaneousImageSerializer(miscellaneous_image, many=True)
            return Response(
                {
                    "miscellaneous_images": miscellaneous_image_serializer.data,
                },
                status=200
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)
"""
# End of code - Ashlekh on 17-04-2025
# Reason - API to get miscellaneous images
"""

"""
# Added by - Ashlekh on 18-04-2025
# Reason - API to get details of Management Gallery
"""
class ManagementGalleryPageView(APIView):
    def get(self, request):
        management_gallery_image = ManagementGalleryImage.objects.all().order_by("-id")
        management_gallery_video = ManagementGalleryVideo.objects.all().order_by("-id")
        try:
            management_gallery_image_serializer = ManagementGalleryImageSerializer(
                management_gallery_image, many=True)

            management_gallery_video_serializer = ManagementGalleryVideoSerializer(
                management_gallery_video, many=True)
            return Response(
                {
                    "management_gallery_image": (
                        management_gallery_image_serializer.data
                    ),
                    "management_gallery_video": (
                        management_gallery_video_serializer.data
                    ),
                },
                status=200,
            )
        except Exception as e:
            logger.error(f"{e}")
            return Response({'error': "Unexpected error occurred"}, status=500)
"""
# End of code - Ashlekh on 18-04-2025
# Reason - API to get details of Management Gallery
"""