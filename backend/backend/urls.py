# Created by - Ashish Dewangan on 08-07-2024
# Reason - To specify url endpoints of django project

from django.contrib import admin
from django.urls import path,include
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/v1/',include('ramkrishna_app.urls'))   
]+ static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
