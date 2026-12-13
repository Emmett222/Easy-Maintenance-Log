from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import CarViewSet, ServiceViewSet, UserView, RegisterView, LogoutView, UserSettingsView

router = DefaultRouter()
router.register(r'cars', CarViewSet, basename='car')
router.register(r'services', ServiceViewSet, basename='service')

urlpatterns = [
    path('', include(router.urls)),
    path('user/me/', UserView.as_view(), name='me'),
    path('register/', RegisterView.as_view(), name='register'),
    path('logout/', LogoutView.as_view(), name='api-logout'),
    path('user_settings/me/', UserSettingsView.as_view(), name='user-settings'),
]