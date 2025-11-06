from django.contrib import admin
from .models import *
from django.utils.html import strip_tags
from django.utils.html import format_html
from django.conf import settings
from django.utils.safestring import mark_safe
from django.utils.html import strip_tags
from django.template.defaultfilters import truncatechars
from django.forms import TextInput
from django import forms

admin.site.site_url = "http://localhost:3000"


@admin.register(User)
class UserModelAdmin(admin.ModelAdmin):
    list_display = ("id", "email", "username", "is_active",
                    "is_superuser", "is_staff")

@admin.register(ResearchAndDevelopment)
class ResearchAndDevelopmentModelAdmin(admin.ModelAdmin):
    def page_content(self):
        return truncatechars(mark_safe(strip_tags(value=self.page_content)), 50)

    def title_and_description(self):
        return truncatechars(mark_safe(strip_tags(value=self.title_and_description)), 50)

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/researchanddevelopment/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    def changeform_view(self, request, object_id=None, form_url='', extra_context=None):
        extra_context = extra_context or {}

        extra_context['show_save_and_add_another'] = False

        return super().changeform_view(request, object_id, form_url, extra_context)

    list_display = ("action", "id", "banner_video_file",
                    title_and_description, page_content)

    def has_add_permission(self, request):
        return False if ResearchAndDevelopment.objects.count() > 0 else True


@admin.register(Homepage)
class HomepageModelAdmin(admin.ModelAdmin):

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/homepage/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    def changeform_view(self, request, object_id=None, form_url='', extra_context=None):
        extra_context = extra_context or {}

        extra_context['show_save_and_add_another'] = False

        return super().changeform_view(request, object_id, form_url, extra_context)
    
    list_display = ("action", "id", "banner_video_file",)

@admin.register(Setting)
class SettingModelAdmin(admin.ModelAdmin):
    list_display = ("id", "action", "logo",
                    "whatsapp_number", "email", "second_email",
                    "office_address", 
                    "copyright_text",
                    )
    
    list_display_links = ("action",)

    exclude = (
        "career_contact_number", 
        "international_sales_contact_number", 
        "first_email_for_international_sales",
        "second_email_for_international_sales",
        "hr_email",
        "factory_address",
        "career_number",
        "domestic_sales_contact_number",
        # Added by - Ashlekh on 18-04-2025
        # Reason - To hide brochure
        "brochure",
        # End of code - Ashlekh on 18-04-2025
        # Reason - To hide brochure
    )
    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/setting/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    def has_add_permission(self, request):
        return False if Setting.objects.count() > 0 else True

    def changeform_view(self, request, object_id=None, form_url='', extra_context=None):
        extra_context = extra_context or {}

        extra_context['show_save_and_add_another'] = False

        return super().changeform_view(request, object_id, form_url, extra_context)

@admin.register(SocialLink)
class SocialLinkModelAdmin(admin.ModelAdmin):
    list_display = ("id", "name", "logo")

# @admin.register(AboutUs)
# class AboutUsModelAdmin(admin.ModelAdmin):
#     def description(self):
#         return truncatechars(mark_safe(strip_tags(value=self.description)), 50)
#     list_display = ("id", "action", "banner_image", description, "video")
#     list_display_links = ("action",)

#     def has_add_permission(self, request):
#         return False if AboutUs.objects.count() > 0 else True

#     def changeform_view(self, request, object_id=None, form_url='', extra_context=None):
#         extra_context = extra_context or {}

#         extra_context['show_save_and_add_another'] = False

#         return super().changeform_view(request, object_id, form_url, extra_context)

#     def action(self, obj):
#         return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/aboutus/"+str(obj.id)+"/change/'>View</a>")
#     action.allow_tags = True

#     def get_form(self, request, obj=None, **kwargs):
#         form = super().get_form(request, obj, **kwargs)
#         form.base_fields["video"].widget= forms.Textarea(attrs={"rows": 5, "cols": 100})
#         return form

# @admin.register(AboutUsAchievement)
# class AboutUsAchievementModelAdmin(admin.ModelAdmin):
#     list_display = ("id", "action", "icon", "title", "description")
#     list_display_links = ("action",)

#     def action(self, obj):
#         return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/aboutusachievement/"+str(obj.id)+"/change/'>View</a>")
#     action.allow_tags = True

#     def get_form(self, request, obj=None, **kwargs):
#         form = super().get_form(request, obj, **kwargs)
#         form.base_fields["description"].widget= forms.Textarea(attrs={"rows": 5, "cols": 100})
#         return form

@admin.register(Events)
class EventsAdmin(admin.ModelAdmin):

    def title(self):
        return truncatechars(mark_safe(strip_tags(value=self.title)), 50)

    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 50)

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/events/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    list_display = ("action", "id", "event_image", title, description)


# @admin.register(MissionAndVision)
# class MissionAndVisionModelAdmin(admin.ModelAdmin):
#     def description(self):
#         return mark_safe(strip_tags(value=truncatechars(self.description, 50)))
#     list_display = ("id", "action", "icon", "title", description)
#     list_display_links = ("action",)

#     def has_add_permission(self, request):
#         return False if MissionAndVision.objects.count() >= 2 else True
    
#     def action(self, obj):
#         return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/missionandvision/"+str(obj.id)+"/change/'>View</a>")
#     action.allow_tags = True

#     def changeform_view(self, request, object_id=None, form_url='', extra_context=None):
#         extra_context = extra_context or {}

#         extra_context['show_save_and_add_another'] = False

#         return super().changeform_view(request, object_id, form_url, extra_context)

# @admin.register(WhyUs)
# class WhyUsModelAdmin(admin.ModelAdmin):

#     def description(self):
#         return mark_safe(strip_tags(value=truncatechars(self.description, 50)))
#     list_display = ("id", "action", "icon", description)

#     def action(self, obj):
#         return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/whyus/"+str(obj.id)+"/change/'>View</a>")
#     action.allow_tags = True

# @admin.register(WhyUsStrength)
# class WhyUsStrengthModelAdmin(admin.ModelAdmin):
    
#     def description(self):
#         return mark_safe(strip_tags(value=truncatechars(self.description, 50)))
    
#     list_display = ("id", "action", description,)

#     exclude = (
#         "background_image",
#     )

#     def has_add_permission(self, request):
#         return False if WhyUsStrength.objects.count() > 0 else True

#     def changeform_view(self, request, object_id=None, form_url='', extra_context=None):
#         extra_context = extra_context or {}

#         extra_context['show_save_and_add_another'] = False

#         return super().changeform_view(request, object_id, form_url, extra_context)

#     def action(self, obj):
#         return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/whyusstrength/"+str(obj.id)+"/change/'>View</a>")
#     action.allow_tags = True
    
# @admin.register(Blog)
# class BlogModelAdmin(admin.ModelAdmin):
#     def description(self):
#         return truncatechars(mark_safe(strip_tags(value=self.description)), 50)
#     list_display = ("id", "action", "image", "title", description)
#     list_display_links = ("action",)

#     def action(self, obj):
#         return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/blog/"+str(obj.id)+"/change/'>View</a>")
#     action.allow_tags = True

@admin.register(GalleryImage)
class GalleryImageModelAdmin(admin.ModelAdmin):
    list_display = ("id", "action", "image",)
    list_display_links = ("action",)

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/galleryimage/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True


@admin.register(GalleryVideo)
class GalleryVideoModelAdmin(admin.ModelAdmin):
    list_display = ("id", "action", "video",)
    list_display_links = ("action",)

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/galleryvideo/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    def get_form(self, request, obj=None, **kwargs):
        form = super().get_form(request, obj, **kwargs)
        form.base_fields["video"].widget= forms.Textarea(attrs={"rows": 5, "cols": 100})
        return form
    
@admin.register(ContactUsRequest)
class ContactUsRequestModelAdmin(admin.ModelAdmin):
    list_display = ("id", "action", "name", "email", "countryCode", "contact_number")
    list_display_links = ("action",)
    readonly_fields = ("created_at",)

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/contactusrequest/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

# @admin.register(Certificate)
# class CertificateModelAdmin(admin.ModelAdmin):

#     list_display = ("action", "certificate_image")
#     list_display_links = ("action",)

#     def action(self, obj):
#         return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/certificate/"+str(obj.id)+"/change/'>View</a>")
#     action.allow_tags = True

# @admin.register(CertificatePageContent)
# class CertificatePageContentModelAdmin(admin.ModelAdmin):
#     def page_content(self):
#         return truncatechars(mark_safe(strip_tags(value=self.page_content)), 50)

#     list_display = ("action", page_content)
#     list_display_links = ("action",)

#     def has_add_permission(self, request):
#         return False if CertificatePageContent.objects.count() > 0 else True

#     def action(self, obj):
#         return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/certificatepagecontent/"+str(obj.id)+"/change/'>View</a>")
#     action.allow_tags = True

#     def changeform_view(self, request, object_id=None, form_url='', extra_context=None):
#         extra_context = extra_context or {}

#         extra_context['show_save_and_add_another'] = False

#         return super().changeform_view(request, object_id, form_url, extra_context)

@admin.register(RequestCallback)
class RequestCallbackAdmin(admin.ModelAdmin):

    def message(self):
        return truncatechars(self.message, 50)
    
    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/requestcallback/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    list_display = ("action", "id", "name", "email",
                    "country","countryCode", "phone", message)

    fields = ("name", "email",
                    "country","countryCode", "phone", 'message')

@admin.register(PrivacyPolicy)
class PrivacyPolicyModelAdmin(admin.ModelAdmin):

    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 50)

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/privacypolicy/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    def changeform_view(self, request, object_id=None, form_url='', extra_context=None):
        extra_context = extra_context or {}

        extra_context['show_save_and_add_another'] = False

        return super().changeform_view(request, object_id, form_url, extra_context)

    list_display = ("action", "id", "title", description)

    def has_add_permission(self, request):
        return False if PrivacyPolicy.objects.count() > 0 else True

@admin.register(TermsAndConditions)
class TermsAndConditionsModelAdmin(admin.ModelAdmin):

    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 50)

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/termsandconditions/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    def changeform_view(self, request, object_id=None, form_url='', extra_context=None):
        extra_context = extra_context or {}

        extra_context['show_save_and_add_another'] = False

        return super().changeform_view(request, object_id, form_url, extra_context)

    list_display = ("action", "id", "title", description)

    def has_add_permission(self, request):
        return False if TermsAndConditions.objects.count() > 0 else True

@admin.register(HomePageCustomerAndProduct)
class HomePageCustomerAndProductAdmin(admin.ModelAdmin):
    list_display = ("id", "action", "image")

    exclude = (
        "title",
    )

    def has_add_permission(self, request):
        return False if HomePageCustomerAndProduct.objects.count() > 0 else True

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/homepagecustomerandproduct/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    def changeform_view(self, request, object_id=None, form_url='', extra_context=None):
        extra_context = extra_context or {}

        extra_context['show_save_and_add_another'] = False

        return super().changeform_view(request, object_id, form_url, extra_context)

@admin.register(HomePageDropDown)
class HomePageDropDownAdmin(admin.ModelAdmin):
    list_display = ("id", "action", "image", "title")

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/homepagedropdown/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

@admin.register(HomePageLinkAndImage)
class HomePageLinkAndImageModelAdmin(admin.ModelAdmin):
    list_display = ("id", "action", "image", "link",)

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/homepagelinkandimage/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

# @admin.register(ProductPageImageAndDescription)
# class ProductPageImageAndDescriptionAdmin(admin.ModelAdmin):
#     def description(self):
#         return truncatechars(mark_safe(strip_tags(value=self.description)), 50)

#     list_display = ("id", "action", description)

#     def action(self, obj):
#         return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/productpageimageanddescription/"+str(obj.id)+"/change/'>View</a>")
#     action.allow_tags = True

@admin.register(HomePageImageAndDescription)
class HomePageImageAndDescriptionAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/homepageimageanddescription/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True


"""
# Added by - Ashlekh on 15-03-2025
# Reason - To register model
"""
@admin.register(Vision)
class VisionAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/vision/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    def has_add_permission(self, request):
        return False if Vision.objects.count() > 0 else True

@admin.register(Mission)
class MissionAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/mission/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    def has_add_permission(self, request):
        return False if Mission.objects.count() > 0 else True

@admin.register(Objective)
class ObjectiveAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/objective/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    def has_add_permission(self, request):
        return False if Objective.objects.count() > 0 else True

@admin.register(CoreValue)
class CoreValueAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/corevalue/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    def has_add_permission(self, request):
        return False if CoreValue.objects.count() > 0 else True

@admin.register(Campus)
class CampusAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/campus/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    def has_add_permission(self, request):
        return False if Campus.objects.count() > 0 else True

@admin.register(SeminarHall)
class SeminarHallAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/seminarhall/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    def has_add_permission(self, request):
        return False if SeminarHall.objects.count() > 0 else True

@admin.register(Canteen)
class CanteenAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/canteen/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    def has_add_permission(self, request):
        return False if Canteen.objects.count() > 0 else True

@admin.register(Sport)
class SportAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/sport/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    def has_add_permission(self, request):
        return False if Sport.objects.count() > 0 else True

@admin.register(PrincipalDesk)
class PrincipalDeskAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/principaldesk/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    def has_add_permission(self, request):
        return False if PrincipalDesk.objects.count() > 0 else True

@admin.register(Management)
class ManagementAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/management/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    def has_add_permission(self, request):
        return False if Management.objects.count() > 0 else True

@admin.register(AdministrativeStaff)
class AdministrativeStaffAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/administrativestaff/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    def has_add_permission(self, request):
        return False if AdministrativeStaff.objects.count() > 0 else True

@admin.register(OtherStaffMember)
class OtherStaffMemberAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/otherstaffmember/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    def has_add_permission(self, request):
        return False if OtherStaffMember.objects.count() > 0 else True
"""
# End of code - Ashlekh on 15-03-2025
# Reason - To register model
"""

"""
# Added by - Ashlekh on 22-03-2025
# Reason - To register Academics models
"""
@admin.register(Commerce)
class CommerceAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/commerce/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    def has_add_permission(self, request):
        return False if Commerce.objects.count() > 0 else True

@admin.register(Computer)
class ComputerAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/computer/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    def has_add_permission(self, request):
        return False if Computer.objects.count() > 0 else True

@admin.register(Communication)
class CommunicationAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/communication/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    def has_add_permission(self, request):
        return False if Communication.objects.count() > 0 else True

@admin.register(Education)
class EducationAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/education/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    def has_add_permission(self, request):
        return False if Education.objects.count() > 0 else True

@admin.register(AcademicsManagement)
class AcademicsManagementAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/academicsmanagement/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    def has_add_permission(self, request):
        return False if AcademicsManagement.objects.count() > 0 else True
"""
# End of code - Ashlekh on 22-03-2025
# Reason - To register different Academics model
"""

"""
# Added by - Ashlekh on 25-03-2025
# Reason - To register different Academics model
"""
@admin.register(CoursesOffered)
class CoursesOfferedAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/coursesoffered/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    def has_add_permission(self, request):
        return False if CoursesOffered.objects.count() > 0 else True

@admin.register(AdmissionProcess)
class AdmissionProcessAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/admissionprocess/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    def has_add_permission(self, request):
        return False if AdmissionProcess.objects.count() > 0 else True

@admin.register(RulesAndRegulation)
class RulesAndRegulationAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/rulesandregulation/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True
    
    def has_add_permission(self, request):
        return False if RulesAndRegulation.objects.count() > 0 else True
"""
# End of code - Ashlekh on 25-03-2025
# Reason - To register different Academics model
"""

"""
# Added by - Ashlekh on 25-03-2025
# Reason - To register Walk-in Advertisement, Strategies, Independence Day And Republic Day, NCTE Portal and Anti Ragging
"""
@admin.register(WalkinAdvertisement)
class WalkinAdvertisementAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/walkinadvertisement/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True
    
    def has_add_permission(self, request):
        return False if WalkinAdvertisement.objects.count() > 0 else True
    
@admin.register(Strategies)
class StrategiesAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/strategies/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True
    
    def has_add_permission(self, request):
        return False if Strategies.objects.count() > 0 else True

@admin.register(IndependenceDayAndRepublicDay)
class IndependenceDayAndRepublicDayAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/independencedayandrepublicday/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True
    
    def has_add_permission(self, request):
        return False if IndependenceDayAndRepublicDay.objects.count() > 0 else True
    
@admin.register(NCTEPortal)
class NCTEPortalAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/ncteportal/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True
    
    def has_add_permission(self, request):
        return False if NCTEPortal.objects.count() > 0 else True
    
@admin.register(AntiRagging)
class AntiRaggingAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/antiragging/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True
    
    def has_add_permission(self, request):
        return False if AntiRagging.objects.count() > 0 else True
"""
# End of code - Ashlekh on 25-03-2025
# Reason - To register Walk-in Advertisement, Strategies, Independence Day And Republic Day, NCTE Portal and Anti Ragging
"""

"""
# Added by - Ashlekh on 26-03-2025
# Reason - To register models Under Section 28, Under Section 6, Campus placement model
"""
# @admin.register(UnderSection28)
# class UnderSection28Admin(admin.ModelAdmin):
#     def description(self):
#         return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
#     list_display = ("id", "action", description, )

#     def action(self, obj):
#         return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/undersection28/"+str(obj.id)+"/change/'>View</a>")
#     action.allow_tags = True
    
#     def has_add_permission(self, request):
#         return False if UnderSection28.objects.count() > 0 else True

@admin.register(UnderSection6)
class UnderSection6Admin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/undersection6/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True
    
    def has_add_permission(self, request):
        return False if UnderSection6.objects.count() > 0 else True
    
@admin.register(CampusPlacement)
class CampusPlacementAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/campusplacement/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True
    
    def has_add_permission(self, request):
        return False if CampusPlacement.objects.count() > 0 else True
"""
# End of code - Ashlekh on 26-03-2025
# Reason - To register models Under Section 28, Under Section 6, Campus placement model
"""

"""
# Added by - Ashlekh on 26-03-2025
# Reason - To register different models of IQAC
"""
@admin.register(CompositionOfIQAC)
class CompositionOfIQACAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/compositionofiqac/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True
    
    def has_add_permission(self, request):
        return False if CompositionOfIQAC.objects.count() > 0 else True

@admin.register(MinutesOfMeeting)
class MinutesOfMeetingAdmin5(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/minutesofmeeting/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True
    
    def has_add_permission(self, request):
        return False if MinutesOfMeeting.objects.count() > 0 else True

@admin.register(ActionTakenReport)
class ActionTakenReportAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/actiontakenreport/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True
    
    def has_add_permission(self, request):
        return False if ActionTakenReport.objects.count() > 0 else True

@admin.register(SSRAndIQAC)
class SSRAndIQACAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/ssrandiqac/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True
    
    def has_add_permission(self, request):
        return False if SSRAndIQAC.objects.count() > 0 else True
"""
# End of code - Ashlekh on 26-03-2025
# Reason - To register different models of IQAC
"""
"""
# Added by - Ashlekh on 26-03-2025
# Reason - To register different models of Events/Activity
"""
@admin.register(WelcomeAndFarewell)
class WelcomeAndFarewellAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/welcomeandfarewell/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True
    
    def has_add_permission(self, request):
        return False if WelcomeAndFarewell.objects.count() > 0 else True
# Commented by - Ashlekh on 19-04-2025
# Reason - To hide Jazz days
# @admin.register(JazzDay)
# class JazzDayAdmin(admin.ModelAdmin):
#     def description(self):
#         return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
#     list_display = ("id", "action", description, )

#     def action(self, obj):
#         return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/jazzday/"+str(obj.id)+"/change/'>View</a>")
#     action.allow_tags = True
    
#     def has_add_permission(self, request):
#         return False if JazzDay.objects.count() > 0 else True
# End of code - Ashlekh on 19-04-2025
# Reason - To hide Jazz days

@admin.register(SportsActivities)
class SportsActivitesAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/sportsactivities/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True
    
    def has_add_permission(self, request):
        return False if SportsActivities.objects.count() > 0 else True

@admin.register(AnnualDay)
class AnnualDayAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/annualday/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True
    
    def has_add_permission(self, request):
        return False if AnnualDay.objects.count() > 0 else True

@admin.register(TripAndPicnic)
class TripAndPicnicAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/tripandpicnic/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True
    
    def has_add_permission(self, request):
        return False if TripAndPicnic.objects.count() > 0 else True
    
@admin.register(SeminarAndWorkshop)
class SeminarAndWorkshopAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/seminarandworkshop/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True
    
    def has_add_permission(self, request):
        return False if SeminarAndWorkshop.objects.count() > 0 else True

@admin.register(ExtensionActivities)
class ExtensionActivitesAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/extensionactivities/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True
    
    def has_add_permission(self, request):
        return False if ExtensionActivities.objects.count() > 0 else True

@admin.register(Miscellaneous)
class MiscellaneousAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/miscellaneous/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True
    
    def has_add_permission(self, request):
        return False if Miscellaneous.objects.count() > 0 else True

"""
# End of code - Ashlekh on 26-03-2025
# Reason - To register different models of Events/Activity
"""

"""
# Added by - Ashlekh on 27-03-2025
# Reason - To register different models Career guidance & Placement, Research, Science Club, Community Service Lab, Cultural Communities, Discipline, Eco Club, Feedback Cell, UGC Cell, Composition of Cells
"""
# @admin.register(AntiSexualHarrasment)
# class AntiSexualHarrasmentAdmin(admin.ModelAdmin):
#     def description(self):
#         return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
#     list_display = ("id", "action", description, )

#     def action(self, obj):
#         return format_html("<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/antisexualharrasment/"+str(obj.id)+"/change/'>View</a>")
#     action.allow_tags = True

#     def has_add_permission(self, request):
#         return False if AntiSexualHarrasment.objects.count() > 0 else True

# @admin.register(CareerGuidanceAndPlacement)
# class CareerGuidanceAndPlacementAdmin(admin.ModelAdmin):
#     def description(self):
#         return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
#     list_display = ("id", "action", description, )

#     def action(self, obj):
#         return format_html("<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/careerguidanceandplacement/"+str(obj.id)+"/change/'>View</a>")
#     action.allow_tags = True

#     def has_add_permission(self, request):
#         return False if CareerGuidanceAndPlacement.objects.count() > 0 else True

# @admin.register(Research)
# class ResearchAdmin(admin.ModelAdmin):
#     def description(self):
#         return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
#     list_display = ("id", "action", description, )

#     def action(self, obj):
#         return format_html("<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/research/"+str(obj.id)+"/change/'>View</a>")
#     action.allow_tags = True

#     def has_add_permission(self, request):
#         return False if Research.objects.count() > 0 else True

# @admin.register(ScienceClub)
# class ScienceClubAdmin(admin.ModelAdmin):
#     def description(self):
#         return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
#     list_display = ("id", "action", description, )

#     def action(self, obj):
#         return format_html("<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/scienceclub/"+str(obj.id)+"/change/'>View</a>")
#     action.allow_tags = True

#     def has_add_permission(self, request):
#         return False if ScienceClub.objects.count() > 0 else True

# @admin.register(CommunityServiceLab)
# class CommunityServiceLabAdmin(admin.ModelAdmin):
#     def description(self):
#         return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
#     list_display = ("id", "action", description, )

#     def action(self, obj):
#         return format_html("<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/communityservicelab/"+str(obj.id)+"/change/'>View</a>")
#     action.allow_tags = True

#     def has_add_permission(self, request):
#         return False if CommunityServiceLab.objects.count() > 0 else True

# @admin.register(CulturalCommunities)
# class CulturalCommunitiesAdmin(admin.ModelAdmin):
#     def description(self):
#         return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
#     list_display = ("id", "action", description, )

#     def action(self, obj):
#         return format_html("<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/culturalcommunities/"+str(obj.id)+"/change/'>View</a>")
#     action.allow_tags = True

#     def has_add_permission(self, request):
#         return False if CulturalCommunities.objects.count() > 0 else True

# @admin.register(Discipline)
# class DisciplineAdmin(admin.ModelAdmin):
#     def description(self):
#         return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
#     list_display = ("id", "action", description, )

#     def action(self, obj):
#         return format_html("<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/discipline/"+str(obj.id)+"/change/'>View</a>")
#     action.allow_tags = True

#     def has_add_permission(self, request):
#         return False if Discipline.objects.count() > 0 else True

# @admin.register(EcoClub)
# class EcoClubAdmin(admin.ModelAdmin):
#     def description(self):
#         return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
#     list_display = ("id", "action", description, )

#     def action(self, obj):
#         return format_html("<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/ecoclub/"+str(obj.id)+"/change/'>View</a>")
#     action.allow_tags = True

#     def has_add_permission(self, request):
#         return False if EcoClub.objects.count() > 0 else True

# @admin.register(FeedbackCell)
# class FeedbackCellAdmin(admin.ModelAdmin):
#     def description(self):
#         return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
#     list_display = ("id", "action", description, )

#     def action(self, obj):
#         return format_html("<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/feedbackcell/"+str(obj.id)+"/change/'>View</a>")
#     action.allow_tags = True

#     def has_add_permission(self, request):
#         return False if FeedbackCell.objects.count() > 0 else True

# @admin.register(UGCCell)
# class UGCCellAdmin(admin.ModelAdmin):
#     def description(self):
#         return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
#     list_display = ("id", "action", description, )

#     def action(self, obj):
#         return format_html("<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/ugccell/"+str(obj.id)+"/change/'>View</a>")
#     action.allow_tags = True

#     def has_add_permission(self, request):
#         return False if UGCCell.objects.count() > 0 else True

# @admin.register(CompositionOfCell)
# class CompositionOfCellAdmin(admin.ModelAdmin):
#     def description(self):
#         return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
#     list_display = ("id", "action", description, )

#     def action(self, obj):
#         return format_html("<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/compositionofcell/"+str(obj.id)+"/change/'>View</a>")
#     action.allow_tags = True

#     def has_add_permission(self, request):
#         return False if CompositionOfCell.objects.count() > 0 else True

"""
# End of code - Ashlekh on 27-03-2025
# Reason - To register different models Career guidance & Placement, Research, Science Club, Community Service Lab, Cultural Communities, Discipline, Eco Club, Feedback Cell, UGC Cell, Composition of Cells
"""

"""
# Added by - Ashlekh on 29-03-2025
# Reason - To register different models of Academic Calendar & Academic Session
"""
@admin.register(AcademicCalendar)
class AcademicCalendarAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/academiccalendar/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    def has_add_permission(self, request):
        return False if AcademicCalendar.objects.count() > 0 else True
    
@admin.register(AcademicSession)
class AcademicSessionAdmin(admin.ModelAdmin):
    def session(self):
        return truncatechars(mark_safe(strip_tags(value=self.session)), 80)
    list_display = ("id", "action", session, )

    def action(self, obj):
        return format_html("<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/academicsession/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True
"""
# End of code - Ashlekh on 29-03-2025
# Reason - To register different models of Academic Calendar & Academic Session
"""

"""
# Added by - Ashlekh on 29-03-2025
# Reason - To register Course model
"""
@admin.register(Course)
class CourseModelAdmin(admin.ModelAdmin):
    list_display = ("id", "action", "course", "degree", "year", "seats_alloted", )

    def action(self, obj):
        return format_html("<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/course/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True
"""
# End of code - Ashlekh on 29-03-2025
# Reason - To register Course model
"""

"""
# Added by - Ashlekh on 29-03-2025
# Reason - To register AlumniAssociation & AlumniMember
"""
@admin.register(AlumniAssociation)
class AlumniAssociationAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/alumniassociation/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    def has_add_permission(self, request):
        return False if AlumniAssociation.objects.count() > 0 else True

@admin.register(AlumniMember)
class AlumniMemberAdmin(admin.ModelAdmin):
    list_display = ("id", "action", "name", "post", )

    def action(self, obj):
        return format_html("<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/alumnimember/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

"""
# End of code - Ashlekh on 29-03-2025
# Reason - To register AlumniAssociation & AlumniMember
"""

"""
# Added by - Ashlekh on 31-03-2025
# Reason - To register StudentUnion, StudentUnionDetail, ImportantLink, ImportantLinkTable
"""
@admin.register(StudentUnion)
class StudentUnionAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/studentunion/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    def has_add_permission(self, request):
        return False if StudentUnion.objects.count() > 0 else True

@admin.register(StudentUnionDetail)
class StudentUnionDetailAdmin(admin.ModelAdmin):
    list_display = ("id", "action", "year",)

    def action(self, obj):
        return format_html("<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/studentuniondetail/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

@admin.register(ImportantLink)
class ImportantLinkAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/importantlink/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    def has_add_permission(self, request):
        return False if ImportantLink.objects.count() > 0 else True

@admin.register(ImportantLinkTable)
class ImportantLinkTableAdmin(admin.ModelAdmin):
    list_display = ("id", "action", "title")

    def action(self, obj):
        return format_html("<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/importantlinktable/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True
"""
# End of code - Ashlekh on 31-03-2025
# Reason - To register StudentUnion, StudentUnionDetail, ImportantLink, ImportantLinkTable
"""

"""
# Added by - Ashlekh on 01-04-2025
# Reason - To register AlumniRegistrationRequest, AlumniRegistrationDetail & AdmissionEnquiryDetail model
"""
@admin.register(AlumniRegistrationRequest)
class AlumniRegistrationRequestModelAdmin(admin.ModelAdmin):
    list_display = ("id", "action", "name", "email", "mobile_number",)
    # list_display_links = ("action",)

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/alumniregistrationrequest/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

@admin.register(AlumniRegistrationDetail)
class AlumniRegistrationDetailAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/alumniregistrationdetail/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    def has_add_permission(self, request):
        return False if AlumniRegistrationDetail.objects.count() > 0 else True
    
@admin.register(AdmissionEnquiryDetail)
class AdmissionEnquiryDetailAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/admissionenquirydetail/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    def has_add_permission(self, request):
        return False if AdmissionEnquiryDetail.objects.count() > 0 else True

@admin.register(AdmissionEnquiryRequest)
class AdmissionEnquiryRequestModelAdmin(admin.ModelAdmin):
    list_display = ("id", "action", "name", "mobile_number", "parent_or_guardian_name", "course", "passout_year",)
    # list_display_links = ("action",)

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/admissionenquiryrequest/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True
"""
# End of code - Ashlekh on 01-04-2025
# Reason - To register AlumniRegistrationRequest, AlumniRegistrationDetal & AdmissionEnquiryDetail model
"""

"""
# Added by - Ashlekh on 02-04-2025
# Reason - To register FooterLink
"""
@admin.register(FooterLink)
class FooterLinkModelAdmin(admin.ModelAdmin):
    list_display = ("id", "action", "name", )
    # list_display_links = ("action",)

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/footerlink/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True
"""
# End of code - Ashlekh on 02-04-2025
# Reason - To register FooterLink
"""

"""
# Added by - Ashlekh on 03-04-2025
# Reason - To register Library Event
"""
@admin.register(LibraryEvent)
class LibraryEventModelAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/libraryevent/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    def has_add_permission(self, request):
        return False if LibraryEvent.objects.count() > 0 else True
"""
# End of code - Ashlekh on 03-04-2025
# Reason - To register Library Event
"""

"""
# Added by - Ashlekh on 11-04-2025
# Reason - To register SSRAndIQACLink
"""
@admin.register(SSRAndIQACDocument)
class SSRAndIQACDocumentModelAdmin(admin.ModelAdmin):
    
    list_display = ("id", "action", "title", )

    def action(self, obj):
        return format_html("<a style='background-color: #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/ssrandiqacdocument/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

"""
# End of code - Ashlekh on 11-04-2025
# Reason - To register SSRAndIQACLink
"""

"""
# Added by - Ashlekh on 12-04-2025
# Reason - To register ManagementTeam
"""
@admin.register(ManagementTeam)
class ManagementTeamModelAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/managementteam/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True
"""
# End of code - Ashlekh on 12-04-2025
# Reason - To register ManagementTeam
"""

"""
# Added by - Ashlekh on 14-04-2025
# Reason - To register Administrative Member
"""
@admin.register(AdministrativeMember)
class AdministrativeMemberModelAdmin(admin.ModelAdmin):
    
    list_display = ("id", "action", "name", )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/administrativemember/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True
"""
# End of code - Ashlekh on 14-04-2025
# Reason - To register Administrative Member
"""

"""
# Added by - Ashlekh on 15-05-2025
# Reason - To register OtherStaffMembersList
"""
@admin.register(OtherStaffMembersList)
class OtherStaffMembersListModelAdmin(admin.ModelAdmin):
    
    list_display = ("id", "action", "name", )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/otherstaffmemberslist/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True
"""
# End of code - Ashlekh on 15-05-2025
# Reason - To register OtherStaffMembersList
"""

"""
# Added by - Ashlekh on 15-04-2025
# Reason - To register different models
"""
@admin.register(Gravience)
class GravienceAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/gravience/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    def has_add_permission(self, request):
        return False if Gravience.objects.count() > 0 else True
    
@admin.register(WomenCell)
class WomenCellModelAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/womencell/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    def has_add_permission(self, request):
        return False if WomenCell.objects.count() > 0 else True

@admin.register(Scholarship)
class ScholarshipModelAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/scholarship/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    def has_add_permission(self, request):
        return False if Scholarship.objects.count() > 0 else True

@admin.register(NSS)
class NSSModelAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/nss/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    def has_add_permission(self, request):
        return False if NSS.objects.count() > 0 else True

@admin.register(ArtAndCraft)
class ArtAndCraftModelAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/artandcraft/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    def has_add_permission(self, request):
        return False if ArtAndCraft.objects.count() > 0 else True

@admin.register(CurriculumDevelopment)
class CurriculumDevelopmentModelAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/curriculumdevelopment/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    def has_add_permission(self, request):
        return False if CurriculumDevelopment.objects.count() > 0 else True

@admin.register(Music)
class MusicModelAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/music/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    def has_add_permission(self, request):
        return False if Music.objects.count() > 0 else True

@admin.register(SportClub)
class SportClubModelAdmin(admin.ModelAdmin):
    def description(self):
        return truncatechars(mark_safe(strip_tags(value=self.description)), 80)
    
    list_display = ("id", "action", description, )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/sportclub/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    def has_add_permission(self, request):
        return False if SportClub.objects.count() > 0 else True

"""
# End of code - Ashlekh on 15-04-2025
# Reason - To register different models
"""

"""
# Added by - Ashlekh on 16-04-2025
# Reason - To register MiscellaneousTitle & MiscellaneousImage
"""
@admin.register(MiscellaneousTitle)
class MiscellaneousTitleModelAdmin(admin.ModelAdmin):
    
    list_display = ("id", "action", "title")

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/miscellaneoustitle/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

@admin.register(MiscellaneousImage)
class MiscellaneousImageModelAdmin(admin.ModelAdmin):
    
    list_display = ("id", "action", "title_id")

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/miscellaneousimage/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

"""
# End of code - Ashlekh on 16-04-2025
# Reason - To register MiscellaneousTitle & MiscellaneousImage
"""

"""
# Added by - Ashlekh on 18-04-2025
# Reason - To register Management Gallery Image & Management Gallery Video
"""
@admin.register(ManagementGalleryImage)
class ManagementGalleryImageModelAdmin(admin.ModelAdmin):
    list_display = ("id", "action", "image",)
    list_display_links = ("action",)

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/managementgalleryimage/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True


@admin.register(ManagementGalleryVideo)
class ManagementGalleryVideoModelAdmin(admin.ModelAdmin):
    list_display = ("id", "action", "video",)
    list_display_links = ("action",)

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/managementgalleryvideo/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

    def get_form(self, request, obj=None, **kwargs):
        form = super().get_form(request, obj, **kwargs)
        form.base_fields["video"].widget= forms.Textarea(attrs={"rows": 5, "cols": 100})
        return form
"""
# End of code - Ashlekh on 18-04-2025
# Reason - To register Management Gallery Image & Management Gallery Video
"""

"""
# Added by - Ashlekh on 18-04-2025
# Reason - To register Academic Management Table
"""
@admin.register(AcademicManagementTable)
class AcademicManagementTableModelAdmin(admin.ModelAdmin):
    
    list_display = ("id", "action", "name", )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/academicmanagementtable/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True
"""
# End of code - Ashlekh on 18-04-2025
# Reason - To register Academic Managment Table
"""

"""
# Added by - Ashlekh on 19-04-2025
# Reason - To register Commerce Faculty Table, Computer Faculty Table, Communication Faculty Table, Education Faculty Table
"""
@admin.register(CommerceFacultyTable)
class CommerceFacultyTableModelAdmin(admin.ModelAdmin):
    
    list_display = ("id", "action", "name", )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/commercefacultytable/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

@admin.register(ComputerFacultyTable)
class ComputerFacultyTableModelAdmin(admin.ModelAdmin):
    
    list_display = ("id", "action", "name", )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/computerfacultytable/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

@admin.register(CommunicationFacultyTable)
class CommunicationFacultyTableModelAdmin(admin.ModelAdmin):
    
    list_display = ("id", "action", "name", )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/communicationfacultytable/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True

@admin.register(EducationFacultyTable)
class EducationFacultyTableModelAdmin(admin.ModelAdmin):
    
    list_display = ("id", "action", "name", )

    def action(self, obj):
        return format_html("<a style='background-color:  #10b981;color:#fff;padding:3px;border-radius: 4px;' href='"+settings.SITE_URL+"admin/ramkrishna_app/educationfacultytable/"+str(obj.id)+"/change/'>View</a>")
    action.allow_tags = True
"""
# End of code - Ashlekh on 19-04-2025
# Reason - To register Commerce Faculty Table, Computer Faculty Table, Communication Faculty Table, Education Faculty Table
"""