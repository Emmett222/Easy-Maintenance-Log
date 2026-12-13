from django.db import IntegrityError
from django.shortcuts import render
from django.contrib.auth import logout
from django.contrib.auth.models import User
from rest_framework import generics, viewsets
from rest_framework.decorators import action
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response
from rest_framework_simplejwt.exceptions import TokenError
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.views import APIView, PermissionDenied
from .models import Car, Service, UserSettings
from .serializers import CarSerializer, ServiceSerializer, UserSerializer, UserRegistrationSerializer, UserSettingsSerializer

class CarViewSet(viewsets.ModelViewSet):
    serializer_class = CarSerializer
    permission_classes = [IsAuthenticated]


    def get_queryset(self):
        return Car.objects.filter(owner=self.request.user)

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)

    @action(detail=True, methods=['patch'])
    def update_mileage(self, request, pk=None):
        car = self.get_object()
        serializer = self.get_serializer(car, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data, status=200)

    @action(detail=True, methods=['patch'])
    def update_name(self, request, pk=None):
        car = self.get_object()
        serializer = self.get_serializer(car, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data, status=200)

    @action(detail=True, methods=['patch'])
    def update_color(self, request, pk=None):
        car = self.get_object()
        serializer = self.get_serializer(car, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data, status=200)

class ServiceViewSet(viewsets.ModelViewSet):
    serializer_class = ServiceSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        queryset = Service.objects.select_related('car').filter(owner=self.request.user)
        car_id = self.request.GET.get('car_id')
        if car_id is not None:
            queryset = queryset.filter(car_id=car_id)
        return queryset

    def perform_create(self, serializer):
            if serializer.validated_data['car'].owner != self.request.user: 
                raise PermissionDenied(...)
            else:
                serializer.save(owner=self.request.user)

class UserView(APIView):
    permission_classes = [IsAuthenticated]
    serializer_class = UserSerializer

    def get(self, request):
        serializer = UserSerializer(instance=request.user)
        return Response(serializer.data)

class RegisterView(generics.CreateAPIView):
     queryset = User.objects.all()
     serializer_class = UserRegistrationSerializer
     permission_classes = [AllowAny]

class LogoutView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        # Makes sure malformed requests dont crash server.
        try:
            refresh_token = RefreshToken(request.data.get('refresh'))
            refresh_token.blacklist()
            return Response({"message": "Successfully logged out"}, status=200)
        except TokenError as e:
            return Response({"detail": str(e)}, status=400)

class UserSettingsView(generics.RetrieveUpdateAPIView):
    serializer_class = UserSettingsSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        try:
            settings, _ = UserSettings.objects.get_or_create(user=self.request.user)
            return settings
        except IntegrityError: # In case two requests happen at the same time.
            return UserSettings.objects.get(user=self.request.user)
