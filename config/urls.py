import os

from django.conf import settings
from django.conf.urls.static import static as static_files
from django.contrib import admin
from django.templatetags.static import static as static_url
from django.urls import include, path
from django.views.generic import RedirectView

urlpatterns = [
    path(
        "favicon.ico",
        RedirectView.as_view(url=static_url("images/favicon.svg"), permanent=True),
    ),
    path('admin/', admin.site.urls),
    path('medicines/', include('apps.medicines.urls')),
    path('pharmacies/', include('apps.pharmacies.urls')),
    path('scans/', include('apps.scans.urls')),
    path('login/', include('apps.login.urls')),
    path('register/', include('apps.register.urls')),
    path('profile/', include('apps.user_profile.urls')),
    path('settings/', include('apps.user_settings.urls')),
    path('', include('apps.home.urls')),
]

# In development, serve profile photos only. Scan images are private and go
# through the login-protected scans:image view instead of MEDIA_ROOT.
if settings.DEBUG:
    urlpatterns += static_files(
        settings.MEDIA_URL + "avatars/",
        document_root=os.path.join(settings.MEDIA_ROOT, "avatars"),
    )
