from django.db import models
from django.contrib.auth.models import AbstractUser
from ckeditor.fields import RichTextField
from django.utils.safestring import mark_safe
from django.utils.html import strip_tags
from django.template.defaultfilters import truncatechars
from django.core.exceptions import ValidationError

"""
# Added by - Ashish Dewangan on 08-07-2024
# Reason - Created a model that will store user details
"""


class User(AbstractUser):
    email = models.EmailField(unique=True)
    username = models.CharField(max_length=150, unique=True)
    # is_active = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)
    EMAIL_FIELD = "email"
    USERNAME_FIELD = "username"
    REQUIRED_FIELDS = ["email"]

    # Commented by - Ashish Dewangan on 05-08-2024
    # Reason - Not required
    # Added by - Ashish Dewangan on 08-07-2024
    # Reason - Overriding save method to generate hashed password if use is created from admin panel
    # def save(self, *args, **kwargs):
    #     if not self.email:
    #         self.set_password(self.password)
    #     super().save(*args, **kwargs)
    # def __init__(self, *args, **kwargs):
    #     super(User, self).__init__(*args, **kwargs)
    #     self.existing_password = self.password
    #     self.existing_email = self.email

    # def save(self, *args, **kwargs):
    #     if self.existing_email:
    #         if self.existing_password != self.password:
    #             self.set_password(self.password)
    #             super().save(*args, **kwargs)
    #     else:
    #         self.set_password(self.password)
    #         super().save(*args, **kwargs)
    # End of code addition by - Ashish Dewangan on 08-07-2024
    # Reason - Overriding save method to generate hashed password if use is created from admin panel
    # End of comment by - Ashish Dewangan on 05-08-2024
    # Reason - Not required

    # Added by - Ashish Dewangan on 08-07-2024
    # Reason - Overriding str method to show relevant details
    def __str__(self):
        return f"{self.email} {self.username}"


    # End of code addition by - Ashish Dewangan on 08-07-2024
    # Reason - Overriding str method to show relevant details
"""    
# End of code addition by - Ashish Dewangan on 08-07-2024
# Reason - Created a model that will store user details
"""

"""
# Added by - Jhamman Lal Sahu on 25-07-2024
# Reason - Created a model that will store Research and Development details
"""


class ResearchAndDevelopment(models.Model):
    banner_video_file = models.FileField(
        upload_to='BED/ResearchAndDevelopment/Video', blank=True, null=True, verbose_name='Banner video/Image file')
    title_and_description = RichTextField(
        blank=True, null=True, verbose_name='Description')
    page_content = RichTextField(blank=True, null=True)

    class Meta:
        verbose_name_plural = "Academic"

    def __str__(self):
        return truncatechars(mark_safe(strip_tags(value=self.title_and_description)), 50)

"""
# End of code addition by Jhamman Lal Sahu on 25-07-2024
# Reason - Created a model that will store Research and Development details details
"""

"""
# Added by - Jhamman Lal Sahu on 29-07-2024
# Reason - Created a model that will store Homepage information
"""


class Homepage(models.Model):
    banner_video_file = models.FileField(
        upload_to='BED/HomePage/Video', blank=True, null=True, verbose_name='Banner video/Image file')

    class Meta:
        verbose_name_plural = "Home Banner"

    def __str__(self):
        return "Home banner"

"""
# End of code addition by Jhamman Lal Sahu on 29-07-2024
#  Reason - Created a model that will store Homepage Information
"""

"""
# Added by - Om Shrivastava on 31-07-2024
# Reason - Created a model that will store Setting, Social links, Contact Details information
"""

# Added by - Ashlekh on 21-08-2024
# Reason - To apply validation for pdf


def validate_brochure(value):
    if not value.name.endswith('.pdf'):
        raise ValidationError('Only PDF files are allowed.')
# End of code - Ashlekh on 21-08-2024
# Reason - To apply validation for pdf


class Setting(models.Model):
    logo = models.ImageField(upload_to="BED/Setting/Image")
    career_contact_number = models.CharField(
        max_length=100, null=True, blank=True, verbose_name='General queries contact number')
    business_contact_number = models.CharField(
        max_length=100, null=True, blank=True, verbose_name="Contact number")
    international_sales_contact_number = models.TextField( null=True, blank=True)
    first_email_for_international_sales = models.EmailField(
        max_length=320, null=True, blank=True)
    second_email_for_international_sales = models.EmailField(
        max_length=320, null=True, blank=True)
    domestic_sales_contact_number = models.CharField(
        max_length=100, null=True, blank=True)
    hr_email = models.EmailField(max_length=320, null=True, blank=True)
    second_email = models.EmailField(max_length=320, null=True, blank=True)
    email = models.EmailField(
        max_length=320, null=True, blank=True, verbose_name="First email")
    whatsapp_number = models.CharField(
        max_length=100, null=True, blank=True)
    office_address = models.TextField(null=True, blank=True)
    map_location_of_office = models.TextField(null=True, blank=True)
    copyright_text = models.TextField(null=True, blank=True)
    brochure = models.FileField(
        upload_to="BED/Setting/Brochure", validators=[validate_brochure], null=True, blank=True)
    factory_address = models.TextField(null=True, blank=True)
    career_number = models.TextField(null=True, blank=True)
    home_page_youtube_section_background_image = models.ImageField(
        upload_to="BED/Setting/Image", null=True, blank=True)
    # Added by - Ashlekh on 12-04-2025
    # Reason - To add field for marquee text
    marquee = models.TextField(null=True, blank=True)
    # End of code - Ashlekh on 12-04-2025
    # Reason - To add field for marquee text
    # Added by - Ashlekh on 18-04-2025
    # Reason - To add field for book library pdf
    library_file = models.FileField(
        upload_to="BED/Setting/LibraryFile", validators=[validate_brochure], null=True, blank=True)
    # End of code - Ashlekh on 18-04-2025
    # Reason - To add field for book library pdf
    
    def __str__(self) -> str:
        return "Setting"

class SocialLink(models.Model):
    logo = models.ImageField(
        upload_to="BED/SocialLinks/Image", max_length=200)
    name = models.CharField(max_length=50)
    link = models.TextField()

    def __str__(self) -> str:
        return "Social Link"


"""
# End of code addition by Om Shrivastava on 31-07-2024
#  Reason - Created a model that will store Setting information
"""


"""
# Added by - Ashlekh on 01-08-2024
# Reason - To have model for storing details of About Us
"""


class AboutUs(models.Model):
    achievement_title = models.CharField(max_length=100, null=True, blank=True)
    banner_image = models.ImageField(
        upload_to="BED/AboutUs/Image", null=True, blank=True)
    description = RichTextField(null=True, blank=True)
    video = models.CharField(max_length=500, null=True, blank=True)

    def __str__(self) -> str:
        return "About Us"

    class Meta:
        verbose_name_plural = "About Us"


"""
# End of code - Ashlekh on 01-08-2024
# Reason - To have model for storing details of About Us
"""

"""
# Added by - Ashlekh on 03-08-2024
# Reason - To have model for storing achievements of about us
"""


class AboutUsAchievement(models.Model):
    icon = models.ImageField(
        upload_to="BED/AboutUsAchievement/Image", null=True, blank=True)
    title = models.CharField(max_length=25, null=True, blank=True)
    description = models.CharField(max_length=150, null=True, blank=True)

    def __str__(self) -> str:
        return "About Us Achievement"
    
    class Meta:
        verbose_name_plural = "About Us Achievement"


"""
# End of code - Ashlekh on 03-08-2024
# Reason - To have model for storing achievements of about us
"""

"""
# Added by - Jhamman Lal Sahu on 31-07-2024
# Reason - created a model that will store Upcoming Certifications details
"""


class UpcomingCertification(models.Model):
    '''
    Upcoming Certification
    '''
    logo_or_image = models.FileField(
        upload_to='BED/UpcomingCertification/Image', blank=True, null=True)
    title = models.TextField(blank=True, null=True, max_length=45)

    class Meta:
        verbose_name_plural = "Accreditation - Upcoming certification"

    def __str__(self):
        return truncatechars(mark_safe(strip_tags(value=self.title)), 50)


"""
# End of code addition by Jhamman Lal Sahu on 31-07-2024
#  Reason - created a model that will store  Upcoming Certifications details
"""

"""
# Added by - Ashlekh on 08-08-2024
# Reason - To have model for storing Business Principles
"""


class BusinessPrinciple(models.Model):
    image = models.ImageField(
        upload_to="BED/BusinessPrinciple/Image", null=True, blank=True)
    title = models.CharField(max_length=30, null=True, blank=True)
    description = models.CharField(max_length=250, null=True, blank=True)

    def __str__(self) -> str:
        return "Business Principle"

    class Meta:
        verbose_name_plural = "Business Principle"

"""
# End of code - Ashlekh on 08-08-2024
# Reason - To have model for storing Business Principles
"""

"""
# Added by - Jhamman Lal Sahu on 08-08-2024
# Reason - created a model that will store Event details
"""


class Events(models.Model):

    event_image = models.ImageField(upload_to="BED/Events/Image", blank=True, null=True)
    event_image2 = models.ImageField(
        upload_to="BED/Events/Image", blank=True, null=True, verbose_name="Second event image")
    event_image3 = models.ImageField(
        upload_to="BED/Events/Image", blank=True, null=True, verbose_name="Third event image")
    event_image4 = models.ImageField(
        upload_to="BED/Events/Image", blank=True, null=True, verbose_name="Forth event image")
    event_image5 = models.ImageField(
        upload_to="BED/Events/Image", blank=True, null=True, verbose_name="Fifth event image")
    title = models.TextField(max_length=250, blank=True, null=True)
    description = RichTextField(blank=True, null=True)

    class Meta:
        verbose_name_plural = "Events"

    def __str__(self):
        return truncatechars(mark_safe(strip_tags(value=self.title)), 50)

"""
# End of code addition by Jhamman Lal Sahu on 08-08-2024
#  Reason - created a model that will store Event details
"""


"""
# Added by - Ashlekh on 09-08-2024
# Reason - To have model for storing Mission & Vision
"""


class MissionAndVision(models.Model):
    icon = models.ImageField(
        upload_to="BED/MissionAndVision/Image", null=True, blank=True)
    title = models.CharField(max_length=20, null=True, blank=True)
    description = RichTextField(null=True, blank=True)

    def __str__(self) -> str:
        return "Mission And Vision"
    
    class Meta:
        verbose_name_plural = "Mission And Vision"

"""
# End of code - Ashlekh on 09-08-2024
# Reason - To have model for storing Mission & Vision
"""

"""
# Added by - Ashlekh on 10-08-2024
# Reason - To have model for storing WhyUs and WhyUsStrength
"""


class WhyUs(models.Model):
    icon = models.ImageField(upload_to="BED/WhyUs/Image", null=True, blank=True)
    description = RichTextField(null=True, blank=True)

    def __str__(self) -> str:
        # return "Objective"
        return "Why Us"
    
    class Meta:
        # verbose_name_plural = "Objective"
        verbose_name_plural = "Why Us"


class WhyUsStrength(models.Model):
    description = RichTextField(null=True, blank=True)
    background_image = models.ImageField(
        upload_to="BED/WhyUs/Image", null=True, blank=True)
    
    def __str__(self):
        return mark_safe(strip_tags(value=truncatechars(self.description, 50)))
    
    class Meta:
        verbose_name_plural = "Aim"
    
"""
# End of code - Ashlekh on 10-08-2024
# Reason - To have model for storing WhyUs and WhyUsStrength
"""

"""
# Added by - Ashlekh on 12-08-2024
# Reason - To have model for Blog
"""


class Blog(models.Model):
    image = models.ImageField(upload_to="BED/News/Image", null=True, blank=True)
    
    title = models.CharField(max_length=100, null=True, blank=True)
    description = RichTextField(null=True, blank=True)

    def __str__(self) -> str:
        return "News"
    
    class Meta:
        verbose_name = "News"
        verbose_name_plural = "News"

"""
# End of code - Ashlekh on 12-08-2024
# Reason - To have model for Blog
"""

"""
# Added by - Ashlekh on 12-08-2024
# Reason - To have model for Gallery Images and Gallery Videos
"""


class GalleryImage(models.Model):
    image = models.ImageField(
        upload_to="BED/GalleryImage/Image", null=True, blank=True)
    
    def __str__(self) -> str:
        return "Gallery Image"
    
    class Meta:
        # Code changed by - Ashlekh on 18-04-2025
        # Reason - To change model name
        verbose_name = "Student Gallery Image"
        # verbose_name_plural = "Gallery Image"
        verbose_name_plural = "Student Gallery Image"
        # End of code - Ashlekh on 18-04-2025
        # Reason - To change model name

class GalleryVideo(models.Model):
    video = models.CharField(max_length=500)
    
    def __str__(self) -> str:
        return "Gallery Video"
    
    class Meta:
        # Code changed by - Ashlekh on 18-04-2025
        # Reason - To change model name
        verbose_name = "Student Gallery Video"
        verbose_name_plural = "Student Gallery Video"
        # verbose_name_plural = "Gallery Video"
        # End of code - Ashlekh on 18-04-2025
        # Reason - To change model name

"""
# End of code - Ashlekh on 12-08-2024
# Reason - To have model for Gallery Images and Gallery Videos
"""

"""
# Added by - Ashlekh on 14-08-2024
# Reason - To have model for Texfer
"""


class Texfer(models.Model):
    banner_image = models.ImageField(
        upload_to="BED/Texfer/Image", null=True, blank=True)
    description = RichTextField(null=True, blank=True)
    
    def __str__(self) -> str:
        return "Texfer"
    
    class Meta:
        verbose_name_plural = "Texfer"

"""
# End of code - Ashlekh on 14-08-2024
# Reason - To have model for Texfer
"""

"""
# Added by - Ashlekh on 14-08-2024
# Reason - To have model for storing 9M group of company
"""


class HomePageCompanyGroup(models.Model):
    image = models.ImageField(
        upload_to="BED/HomePageCompanyGroup/Image", null=True, blank=True)
    
    def __str__(self) -> str:
        return "Home Page Company Group"
    
    class Meta:
        verbose_name_plural = "Home Page Company Group"

"""
# End of code - Ashlekh on 14-08-2024
# Reason - To have model for storing 9M group of company 
"""


"""
# Added by - Ashlekh on 16-08-2024
# Reason - To have model for storing Contact Us Request
"""


class ContactUsRequest(models.Model):
    name = models.CharField(max_length=250, null=True, blank=True)
    email = models.EmailField(null=True, blank=True)
    countryCode = models.CharField(max_length=5, null=True, blank=True)
    contact_number = models.CharField(max_length=20, null=True, blank=True)
    message = models.TextField(null=True, blank=True)
    created_at = models.DateField(auto_now_add=True, null=True, blank=True)

    def __str__(self) -> str:
        return "Contact Us Request"
    
    class Meta:
        verbose_name_plural = "Contact Us Request"

"""
# End of code - Ashlekh on 16-08-2024
# Reason - To have model for storing Contact Us Request
"""


"""
# Added by - Ashish Dewangan on 17-08-2024
# Reason - Created a model that will store Certificates
"""


class Certificate(models.Model):
    certificate_image = models.ImageField(
        upload_to='BED/ServicesAndCertificates/Image', blank=True, null=True)
    
    class Meta:
        verbose_name = "Services and Certificates"
        verbose_name_plural = "Services and Certificates"

    def __str__(self):
        return truncatechars(self.certificate_image, 50)


"""
# End of code addition by - Ashish Dewangan on 17-08-2024
# Reason - Created a model that will store Certificates
"""

"""
# Added by - Ashish Dewangan on 17-08-2024
# Reason - Created a model that will store text content of Certificates
"""


class CertificatePageContent(models.Model):
    page_content = RichTextField(blank=True, null=True)

    class Meta:
        verbose_name = "Service and Certificate page contents"
        verbose_name_plural = "Service and Certificate page contents"
    

    def __str__(self):
        return truncatechars(mark_safe(strip_tags(value=self.page_content)), 50)


"""
# End of code addition by - Ashish Dewangan on 17-08-2024
# Reason - Created a model that will store text content of Certificates
"""


"""
# Added by - Jhamman on 12-08-2024
# Reason - To have model to store request callback information
"""


class RequestCallback(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField(max_length=100, null=True, blank=True)
    country = models.CharField(max_length=100, null=True, blank=True)
    phone = models.CharField(max_length=13, null=True, blank=True)
    message = models.TextField(max_length=500)
    countryCode = models.CharField(max_length=5, null=True, blank=True)

    class Meta:
        verbose_name_plural = "Request callback"

    def __str__(self):
        return truncatechars(mark_safe(strip_tags(value=self.name)), 50)

"""
# End of code - Jhamman on 12-08-2024
# Reason - To have model to store request callback information
"""


"""
# Added by - Jhamman Lal Sahu on 17-08-2024
# Reason - Model to store content of privacy policy
"""


class PrivacyPolicy(models.Model):
    title = models.CharField(max_length=100)
    description = RichTextField(null=True, blank=True)

    class Meta:
        verbose_name_plural = "Privacy policy"

    def __str__(self):
        return truncatechars(mark_safe(strip_tags(value=self.title)), 50)

"""
# End of code - Jhamman Lal sahu on 17-08-2024
# Reason - Model to store content of privacy policy
"""


"""
# Added by - Jhamman Lal Sahu on 17-08-2024
# Reason - Model to store content of Terms and Condition
"""


class TermsAndConditions(models.Model):
    title = models.CharField(max_length=100)
    description = RichTextField(null=True, blank=True)

    class Meta:
        verbose_name_plural = "Terms and conditions"

    def __str__(self):
        return truncatechars(mark_safe(strip_tags(value=self.title)), 50)

"""
# Added by - Ashlekh on 17-08-2024
# Reason - To have model for storing HomePageCustomerAndProduct
"""


class HomePageCustomerAndProduct(models.Model):
    title = models.CharField(max_length=100, null=True, blank=True)
    image = models.ImageField(
        upload_to="BED/HomePageCustomerAndProduct/Image", null=True, blank=True)
    description = RichTextField(null=True, blank=True)
    image2 = models.ImageField(upload_to="BED/HomePageCustomerAndProduct/Image", null=True, blank=True)
    image3 = models.ImageField(upload_to="BED/HomePageCustomerAndProduct/Image", null=True, blank=True)
    image4 = models.ImageField(upload_to="BED/HomePageCustomerAndProduct/Image", null=True, blank=True)
    image5 = models.ImageField(upload_to="BED/HomePageCustomerAndProduct/Image", null=True, blank=True)

    def __str__(self) -> str:
        return "Home Page Customer And Product"

    class Meta:
        verbose_name = "Home Page Images"
        verbose_name_plural = "Home Page Images"

"""
# End of code - Ashlekh on 17-08-2024
# Reason - To have model for storing HomePageCustomerAndProduct
"""


"""
# Added by - Ashlekh on 17-08-2024
# Reason - To have model for storing HomePageDropDown
"""


class HomePageDropDown(models.Model):
    title = models.CharField(max_length=100, null=True, blank=True)
    image = models.ImageField(
        upload_to="BED/HomePageDropDown/Image", null=True, blank=True)
    description = RichTextField(null=True, blank=True)

    def __str__(self) -> str:
        return "Home Page Drop Down"
    
    class Meta:
        verbose_name_plural = "Home Page Drop Down"

"""
# End of code - Ashlekh on 17-08-2024
# Reason - To have model for storing HomePageDropDown
"""

"""
# Added by - Ashlekh on 17-08-2024
# Reason - To have model for storing HomePageCompanyInformation
"""


# class HomePageCompanyInformation(models.Model):
#     background_image = models.ImageField(
#         upload_to="Images/HomePageCompanyInformation", null=True, blank=True)
#     description = RichTextField(null=True, blank=True)


"""
# End of code - Ashlekh on 17-08-2024
# Reason - To have model for storing HomePageCompanyInformation
"""

"""
# Added by - Ashlekh on 02-09-2024
# Reason - To have model for storing members in Management
"""


class ManagementMember(models.Model):
    image = models.ImageField(
        upload_to="BED/ManagementMember/Image", null=True, blank=True)
    name = models.CharField(max_length=100, null=True, blank=True)
    designation = models.CharField(max_length=100, null=True, blank=True)
    description = RichTextField(null=True, blank=True)

    def __str__(self) -> str:
        return "Management Member"

    class Meta:
        verbose_name_plural = "Management Member"


"""
# End of code - Ashlekh on 02-09-2024
# Reason - To have model for storing members in Management
"""

"""
# Added by - Ashlekh on 13-09-2024
# Reason - To have model for storing HomePageLinkAndImage
"""


class HomePageLinkAndImage(models.Model):
    image = models.ImageField(
        upload_to="BED/HomePageLinkAndImage/Image", null=True, blank=True)
    link = models.TextField(null=True, blank=True)

    def __str__(self):
        return "HomePageLinkAndImage"

"""
# End of code - Ashlekh on 13-09-2024
# Reason - To have model for storing HomePageLinkAndImage
"""

"""
# Added by - Ashlekh on 23-12-2024
# Reason - Table to display image and description in product page
"""
class ProductPageImageAndDescription(models.Model):
    image = models.ImageField(
        upload_to="BED/ProductPageImageAndDescription/Image", null=True, blank=True)
    description = RichTextField(null=True, blank=True)

    def __str__(self):
        return "ProductPageImageAndDescription"
"""
# End of code - Ashlekh on 23-12-2024
# Reason - Table to display image and description in product page
"""

"""
# Added by - Ashlekh on 08-01-2025
# Reason - To add Home Page Image and Description
"""
class HomePageImageAndDescription(models.Model):
    image = models.ImageField(upload_to="BED/HomePageImageAndDescription/Image", null=True, blank=True)
    description = RichTextField(null=True, blank=True)
    background_image = models.ImageField(upload_to="BED/HomePageImageAndDescription/Image", null=True, blank=True)
    # Added by - Ashlekh on 21-04-2025
    # Reason - To add title
    title = models.CharField(max_length=250, null=True, blank=True)
    # End of code - Ashlekh on 21-04-2025
    # Reason - To add title
"""
# End of code - Ashlekh on 08-01-2025
# Reason - To add Home Page Image and Description
"""

"""
# Added by - Ashlekh on 15-03-2025
# Reason - To add model
"""
class Vision(models.Model):
    image = models.ImageField(upload_to="BED/Vision/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Vision"

class Mission(models.Model):
    image = models.ImageField(upload_to="BED/Mission/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Mission"


class Objective(models.Model):
    image = models.ImageField(upload_to="BED/Objective/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Objective"


class CoreValue(models.Model):
    image = models.ImageField(upload_to="BED/CoreValue/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "CoreValue"

class Campus(models.Model):
    image = models.ImageField(upload_to="BED/Campus/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Campus"

class SeminarHall(models.Model):
    image = models.ImageField(upload_to="BED/SeminarHall/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Seminar Hall"

class Canteen(models.Model):
    image = models.ImageField(upload_to="BED/Canteen/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Canteen"

class Sport(models.Model):
    image = models.ImageField(upload_to="BED/Sport/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Sports"
    
class PrincipalDesk(models.Model):
    image = models.ImageField(upload_to="BED/PrincipalDesk/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Principal's Desk"

class Management(models.Model):
    image = models.ImageField(upload_to="BED/Management/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Management"

class AdministrativeStaff(models.Model):
    image = models.ImageField(upload_to="BED/AdministrativeStaff/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Administrative Staff"

class OtherStaffMember(models.Model):
    image = models.ImageField(upload_to="BED/OtherStaffMember/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Other Staff Members"
"""
# End of code - Ashlekh on 15-03-2025
# Reason - To add model
"""

"""
# Added by - Ashlekh on 22-03-2025
# Reason - To add Academics model
"""
class Commerce(models.Model):
    image = models.ImageField(upload_to="BED/Commerce/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Commerce"

class Computer(models.Model):
    image = models.ImageField(upload_to="BED/Computer/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Computer"

class Communication(models.Model):
    image = models.ImageField(upload_to="BED/Communication/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Communication"

class Education(models.Model):
    image = models.ImageField(upload_to="BED/Education/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Education"

class AcademicsManagement(models.Model):
    image = models.ImageField(upload_to="BED/AcademicsManagement/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Academics Management"
"""
# End of code - Ashlekh on 22-03-2025
# Reason - To add Academics model
"""

"""
# Added by - Ashlekh on 25-03-2025
# Reason - To add Academic model
"""
class CoursesOffered(models.Model):
    image = models.ImageField(upload_to="BED/CoursesOffered/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Courses Offered"

class AdmissionProcess(models.Model):
    image = models.ImageField(upload_to="BED/AdmissionProcess/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Admission Process"

class RulesAndRegulation(models.Model):
    image = models.ImageField(upload_to="BED/RulesAndRegulation/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Rules and Regulation"
"""
# End of code - Ashlekh on 25-03-2025
# Reason - To add Academic model
"""

"""
# Added by - Ashlekh on 25-03-2025
# Reason - To add Walk-in Advertisement, Strategies, Independence Day And Republic Day, NCTE Portal and Anti Ragging
"""
class WalkinAdvertisement(models.Model):
    image = models.ImageField(upload_to="BED/WalkinAdvertisement/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Walkin Advertisement"


class Strategies(models.Model):
    image = models.ImageField(upload_to="BED/Strategies/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Strategies"


class IndependenceDayAndRepublicDay(models.Model):
    image = models.ImageField(upload_to="BED/IndependenceDayAndRepublicDay/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Independence Day & Republic Day"


class NCTEPortal(models.Model):
    image = models.ImageField(upload_to="BED/NCTEPortal/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "NCTE Portal"


class AntiRagging(models.Model):
    image = models.ImageField(upload_to="BED/AntiRagging/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Anti Ragging"

"""
# End of code - Ashlekh on 25-03-2025
# Reason - To add Walk-in Advertisement, Strategies, Independence Day And Republic Day, NCTE Portal and Anti Ragging
"""

"""
# Added by - Ashlekh on 26-03-2025
# Reason - To add models Under section 28, Under section 6, Campus placement
"""
class UnderSection28(models.Model):
    image = models.ImageField(upload_to="BED/UnderSection28/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Under Section 28"

class UnderSection6(models.Model):
    image = models.ImageField(upload_to="BED/UnderSection6/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Under Section 6"

class CampusPlacement(models.Model):
    image = models.ImageField(upload_to="BED/CampusPlacement/Image", null=True, blank=True)
    description = RichTextField()

    # Added by - Ashlekh on 16-04-2025
    # Reason - To change model name
    class Meta:
        verbose_name = "Placement"
        verbose_name_plural = "Placement"
    # End of code - Ashlekh on 16-04-2025
    # Reason - To change model name

    def __str__(self):
        return "Placement"
"""
# End of code - Ashlekh on 26-03-2025
# Reason - To add models Under section 28, Under section 6, Campus placement
"""

"""
# Added by - Ashlekh on 26-03-2025
# Reason - To add models for IQAC
"""
class CompositionOfIQAC(models.Model):
    image = models.ImageField(upload_to="BED/CompositionOfIQAC/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Composition of IQAC"

class MinutesOfMeeting(models.Model):
    image = models.ImageField(upload_to="BED/MinutesOfMeeting/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Minutes of Meeting"

class ActionTakenReport(models.Model):
    image = models.ImageField(upload_to="BED/ActionTakenReport/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Action Taken Report"

class SSRAndIQAC(models.Model):
    image = models.ImageField(upload_to="BED/SSRAndIQAC/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "SSR & IQAC"
"""
# End of code - Ashlekh on 26-03-2025
# Reason - To add models for IQAC
"""

"""
# Added by - Ashlekh on 26-03-2025
# Reason - To add models for different Events/Activity models
"""
class WelcomeAndFarewell(models.Model):
    image = models.ImageField(upload_to="BED/WelcomeAndFarewell/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Welcome & Farewell"

class JazzDay(models.Model):
    image = models.ImageField(upload_to="BED/JazzDay/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Jazz Day"

class SportsActivities(models.Model):
    image = models.ImageField(upload_to="BED/SportsActivities/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Sports Activities"

class AnnualDay(models.Model):
    image = models.ImageField(upload_to="BED/AnnualDay/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Annual Day"

class TripAndPicnic(models.Model):
    image = models.ImageField(upload_to="BED/TripAndPicnic/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Trip & Picnic"

class SeminarAndWorkshop(models.Model):
    image = models.ImageField(upload_to="BED/SeminarAndWorkshop/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Seminar & Workshop"

class ExtensionActivities(models.Model):
    image = models.ImageField(upload_to="BED/ExtensionActivities/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Extension Activities"

class Miscellaneous(models.Model):
    image = models.ImageField(upload_to="BED/Miscellaneous/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Miscellaneous"
"""
# End of code - Ashlekh on 26-03-2025
# Reason - To add models for different Events/Activity models
"""

"""
# Added by - Ashlekh on 27-03-2025
# Reason - To add models for Career guidance & Placement, Research, Science Club, Community Service Lab, Cultural Communities, Discipline, Eco Club, Feedback Cell, UGC Cell, Composition of Cells
"""
class AntiSexualHarrasment(models.Model):
    image = models.ImageField(upload_to="BED/AntiSexualHarrasment/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Anti Sexual Harassment"

class CareerGuidanceAndPlacement(models.Model):
    image = models.ImageField(upload_to="BED/CareerGuidanceAndPlacement/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Career Guidance and Placement"

class Research(models.Model):
    image = models.ImageField(upload_to="BED/Research/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Research"

class ScienceClub(models.Model):
    image = models.ImageField(upload_to="BED/ScienceClub/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Science Club"

class CommunityServiceLab(models.Model):
    image = models.ImageField(upload_to="BED/CommunityServiceLab/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Community Service Lab"

class CulturalCommunities(models.Model):
    image = models.ImageField(upload_to="BED/CulturalCommunities/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Cultural Communities"

class Discipline(models.Model):
    image = models.ImageField(upload_to="BED/Discipline/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Discipline"

class EcoClub(models.Model):
    image = models.ImageField(upload_to="BED/EcoClub/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Eco Club"

class FeedbackCell(models.Model):
    image = models.ImageField(upload_to="BED/FeedbackCell/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Feedback Cell"

class UGCCell(models.Model):
    image = models.ImageField(upload_to="BED/UGCCell/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "UGC Cell"

class CompositionOfCell(models.Model):
    image = models.ImageField(upload_to="BED/CompositionOfCell/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Composition of Cell"
"""
# End of code - Ashlekh on 27-03-2025
# Reason - To add models for Career guidance & Placement, Research, Science Club, Community Service Lab, Cultural Communities, Discipline, Eco Club, Feedback Cell, UGC Cell, Composition of Cells
"""

"""
# Added by - Ashlekh on 29-03-2025
# Reason - To add model for Academic calendar
"""
class AcademicCalendar(models.Model):
    image = models.ImageField(upload_to="BED/AcademicCalendar/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Academic Calendar"

class AcademicSession(models.Model):
    session = models.CharField(max_length=250)
    academic_calendar = models.FileField(upload_to="BED/AcademicSession/Files", null=True, blank=True)

    def __str__(self):
        return "Academic Session"
"""
# End of code - Ashlekh on 29-03-2025
# Reason - To add model for Academic calendar
"""

"""
# Added by - Ashlekh on 29-03-2025
# Reason - To add model for Courses offered
"""
class Course(models.Model):
    course = models.CharField(max_length=250)
    degree = models.CharField(max_length=250, null=True, blank=True)
    year = models.CharField(max_length=250, null=True, blank=True)
    seats_alloted = models.IntegerField(null=True, blank=True)
    curriculum = models.FileField(upload_to="BED/Courses/Files", null=True, blank=True)

    def __str__(self):
        return "Courses"
"""
# End of code - Ashlekh on 29-03-2025
# Reason - To add model for Courses offered
"""

"""
# Added by - Ashlekh on 29-03-2025
# Reason - To add Alumni Association
"""
class AlumniAssociation(models.Model):
    image = models.ImageField(upload_to="BED/AlumniAssociation/Images", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Alumni Association"
    
class AlumniMember(models.Model):
    name = models.CharField(max_length=250)
    post = models.CharField(max_length=250, null=True, blank=True)

    def __str__(self):
        return "Alumni Member"
"""
# End of code - Ashlekh on 29-03-2025
# Reason - To add Alumni Association
"""

"""
# Added by - Ashlekh on 31-03-2025
# Reason - To add model for Student Union and Student Union Details
"""
class StudentUnion(models.Model):
    image = models.ImageField(upload_to="BED/StudentUnion/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Student Union"
    
class StudentUnionDetail(models.Model):
    year = models.CharField(max_length=255)
    # link = models.TextField(null=True, blank=True)
    file = models.FileField(upload_to="BED/StudentUnionDetail/Files", null=True, blank=True)

    def __str__(self):
        return "Student Union Detail"
    
class ImportantLink(models.Model):
    image = models.ImageField(upload_to="BED/ImportantLink/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Important Link"

class ImportantLinkTable(models.Model):
    title = models.CharField(max_length=250)
    url = models.TextField()

    def __str__(self):
        return "Important Link Table"
"""
# End of code - Ashlekh on 31-03-2025
# Reason - To add model for Student Union and Student Union Details
"""

"""
# Added by - Ashlekh on 01-04-2025
# Reason - To save details of Alumni
"""
class AlumniRegistrationRequest(models.Model):
    name = models.CharField(max_length=250)
    mobile_number = models.CharField(max_length=250)
    degree = models.CharField(max_length=250)
    year_passed_out = models.IntegerField()
    email = models.EmailField(null=True,blank=True)
    occupation = models.TextField()

    def __str__(self):
        return "Alumni Registration Request"

class AlumniRegistrationDetail(models.Model):
    image = models.ImageField(upload_to="BED/AlumniRegistrationDetail/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Alumni Registration Details"
"""
# End of code - Ashlekh on 01-04-2025
# Reason - To save details of Alumni
"""

"""
# Added by - Ashlekh on 01-04-2025
# Reason - Model for Admission Enquiry & its details
"""
class AdmissionEnquiryDetail(models.Model):
    image = models.ImageField(upload_to="BED/AdmissionEnquiryDetail/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Admission Enquiry Detail"

class AdmissionEnquiryRequest(models.Model):
    name = models.CharField(max_length=250)
    mobile_number = models.CharField(max_length=15)
    parent_or_guardian_name = models.CharField(max_length=250, verbose_name="Parent / Guardian name")
    parent_or_guardian_mobile_number = models.CharField(max_length=15, null=True, blank=True, verbose_name="Parent / Guardian Mobile Number")
    parent_or_guardian_occupation = models.TextField(null=True, blank=True, verbose_name="Parent / Guardian Occupation")
    course = models.CharField(max_length=250)
    passout_year = models.CharField(max_length=250)
    percentage = models.DecimalField(max_digits=5, decimal_places=2, null=True, blank=True)
    school_or_college = models.CharField(max_length=500, null=True, blank=True, verbose_name="School / College")
    board_or_university = models.CharField(max_length=500, null=True, blank=True, verbose_name="Board / University")

    def __str__(self):
        return "Admission Enquiry Request"
"""
# End of code - Ashlekh on 01-04-2025
# Reason - Model for Admission Enquiry & its details
"""

"""
# Added by - Ashlekh on 02-04-2025
# Reason - Model for storing url at footer
"""
class FooterLink(models.Model):
    name = models.CharField(max_length=250)
    url = models.TextField(null=True, blank=True)

    # Added by - Ashlekh on 19-04-2025
    # Reason - To change model name
    class Meta:
        verbose_name = "Important Links Footer"
        verbose_name_plural = "Important Links Footer"
    # End of code - Ashlekh on 19-04-2025
    # Reason - To change model name
    def __str__(self):
        return "Footer Link"
"""
# End of code - Ashlekh on 02-04-2025
# Reason - Model for storing url at footer
"""

"""
# Added by - Ashlekh on 03-04-2025
# Reason - Model for storing Library Events
"""
class LibraryEvent(models.Model):
    image = models.ImageField(upload_to="BED/LibraryEvent/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Library Event"
"""
# End of code - Ashlekh on 03-04-2025
# Reason - Model for storing Library Events
"""

"""
# Added by - Ashlekh on 11-04-2025
# Reason - To add model to store document of SSR and IQAC
"""
class SSRAndIQACDocument(models.Model):
    title = models.CharField(max_length=50)
    file = models.FileField(upload_to="BED/SSRAndIQACDocument/Files", null=True, blank=True)

    def __str__(self):
        return "SSR And IQAC"
"""
# End of code - Ashlekh on 11-04-2025
# Reason - To add model to store document of SSR and IQAC
"""

"""
# Added by - Ashlekh on 12-04-2025
# Reason - To add model for Management Team
"""
class ManagementTeam(models.Model):
    image = models.ImageField(upload_to="BED/ManagementTeam/Image", null=True, blank=True)
    description = RichTextField(null=True, blank=True)
    # Added by - Ashlekh on 18-04-2025
    # Reason - To add name & designation
    name = models.CharField(max_length=250, null=True, blank=True)
    designation = models.CharField(max_length=250, null=True, blank=True)
    # End of code - Ashlekh on 18-04-2025
    # Reason - To add name & designation

    def __str__(self):
        return "Management Team"
"""
# End of code - Ashlekh on 12-04-2025
# Reason - To add model for Management Team
"""

"""
# Added by - Ashlekh on 14-04-2025
# Reason - To add model for Administrative Staff Details
"""
class AdministrativeMember(models.Model):
    image = models.ImageField(upload_to="BED/AdministrativeMember/Image", null=True, blank=True)
    name = models.CharField(max_length=250)
    designation = models.TextField(null=True, blank=True)
    educational_qualification = models.TextField()
    # Code changed by - Ashlekh on 22-04-2025
    # Reason - To remove mandatory from contact number
    # contact_number = models.CharField(max_length=25)
    contact_number = models.CharField(max_length=25, null=True, blank=True)
    # End of code - Ashlekh on 22-04-2025
    # Reason - To remove mandatory from contact number
    email = models.EmailField(null=True, blank=True)

    def __str__(self):
        return "Administrative Member"
"""
# End of code - Ashlekh on 14-04-2025
# Reason - To add model for Administrative Staff Details
"""

"""
# Added by - Ashlekh on 15-04-2025
# Reason - To have model for Other Staff Members List
"""
class OtherStaffMembersList(models.Model):
    name = models.CharField(max_length=250)
    designation = models.CharField(max_length=300)

    def __str__(self):
        return "Other Staff Members List"
"""
# End of code - Ashlekh on 15-04-2025
# Reason - To have model for Other Staff Members List
"""

"""
# Added by - Ashlekh on 15-04-2025
# Reason - To have model for Gravience, Women Cell, Scholarship, Student Union, NSS, Placement
"""
class Gravience(models.Model):
    image = models.ImageField(upload_to="BED/Gravience/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Gravience"

class WomenCell(models.Model):
    image = models.ImageField(upload_to="BED/WomenCell/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Women Cell"

class Scholarship(models.Model):
    image = models.ImageField(upload_to="BED/Scholarship/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Scholarship"

class NSS(models.Model):
    image = models.ImageField(upload_to="BED/NSS/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "NSS"
    
class Placement(models.Model):
    image = models.ImageField(upload_to="BED/Placement/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Placement"
    
class ArtAndCraft(models.Model):
    image = models.ImageField(upload_to="BED/ArtAndCraft/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Art and Craft"

class CurriculumDevelopment(models.Model):
    image = models.ImageField(upload_to="BED/CurriculumDevelopment/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Curriculum Development"

class Music(models.Model):
    image = models.ImageField(upload_to="BED/Music/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Music"

class SportClub(models.Model):
    image = models.ImageField(upload_to="BED/SportClub/Image", null=True, blank=True)
    description = RichTextField()

    def __str__(self):
        return "Sport Club"
"""
# End of code - Ashlekh on 15-04-2025
# Reason - To have model for Gravience, Women Cell, Scholarship, Student Union, NSS, Placement
"""

"""
# Added by - Ashlekh on 16-04-2025
# Reason - To add models for Miscellaneous Title & Images
"""
class MiscellaneousTitle(models.Model):
    title = models.TextField()

    def __str__(self):
        return self.title

class MiscellaneousImage(models.Model):
    title_id = models.ForeignKey(MiscellaneousTitle, on_delete=models.CASCADE)
    image = models.ImageField(upload_to="BED/MiscellanousImage/Image")

    def __str__(self):
        return f"Images for {self.title_id.title}"
"""
# End of code - Ashlekh on 16-04-2025
# Reason - To add models for Miscellaneous Title & Images
"""

"""
# Added by - Ashlekh on 18-04-2025
# Reason - To add models for Management Gallery Image & Management Gallery Video
"""
class ManagementGalleryImage(models.Model):
    image = models.ImageField(
        upload_to="BED/ManagementGalleryImage/Image")
    
    def __str__(self) -> str:
        return "Management Gallery Image"

class ManagementGalleryVideo(models.Model):
    video = models.CharField(max_length=500)
    
    def __str__(self) -> str:
        return "Management Gallery Video"
"""
# End of code - Ashlekh on 18-04-2025
# Reason - To add models for Management Gallery Image & Management Gallery Video
"""

"""
# Added by - Ashlekh on 18-04-2025
# Reason - To add model for displaying list in Academic Management
"""
class AcademicManagementTable(models.Model):
    image = models.ImageField(upload_to="BED/AcademicManagementTable/Image", null=True, blank=True)
    name = models.CharField(max_length=250)
    designation = models.TextField(null=True, blank=True)
    educational_qualification = models.TextField()
    contact_number = models.CharField(max_length=25)
    email = models.EmailField(null=True, blank=True)

    def __str__(self):
        return "Academic Management Table"
"""
# End of code - Ashlekh on 18-04-2025
# Reason - To add model for displaying list in Academic Management
"""

"""
# Added by - Ashlekh on 19-04-2025
# Reason - To add model for displaying list in Commerce, Computers, Communication, Education
"""
class CommerceFacultyTable(models.Model):
    image = models.ImageField(upload_to="BED/CommerceFacultyTable/Image", null=True, blank=True)
    name = models.CharField(max_length=250)
    designation = models.TextField(null=True, blank=True)
    educational_qualification = models.TextField()
    contact_number = models.CharField(max_length=25)
    email = models.EmailField(null=True, blank=True)

    def __str__(self):
        return "Commerce Faculty Table"

class ComputerFacultyTable(models.Model):
    image = models.ImageField(upload_to="BED/ComputerFacultyTable/Image", null=True, blank=True)
    name = models.CharField(max_length=250)
    designation = models.TextField(null=True, blank=True)
    educational_qualification = models.TextField()
    contact_number = models.CharField(max_length=25)
    email = models.EmailField(null=True, blank=True)

    def __str__(self):
        return "Computer Faculty Table"
    
class CommunicationFacultyTable(models.Model):
    image = models.ImageField(upload_to="BED/CommunicationFacultyTable/Image", null=True, blank=True)
    name = models.CharField(max_length=250)
    designation = models.TextField(null=True, blank=True)
    educational_qualification = models.TextField()
    contact_number = models.CharField(max_length=25)
    email = models.EmailField(null=True, blank=True)

    def __str__(self):
        return "Communication Faculty Table"

class EducationFacultyTable(models.Model):
    image = models.ImageField(upload_to="BED/EducationFacultyTable/Image", null=True, blank=True)
    name = models.CharField(max_length=250)
    designation = models.TextField(null=True, blank=True)
    educational_qualification = models.TextField()
    contact_number = models.CharField(max_length=25)
    email = models.EmailField(null=True, blank=True)

    def __str__(self):
        return "Education Faculty Table"
"""
# End of code - Ashlekh on 19-04-2025
# Reason - To add model for displaying list in Commerce, Computers, Communication, Education
"""