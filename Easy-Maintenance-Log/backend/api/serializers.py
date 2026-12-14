from rest_framework import serializers
from .models import Car, Service, UserSettings
from django.contrib.auth.models import User
from rest_framework import serializers

class CarSerializer(serializers.ModelSerializer):
    class Meta:
        model = Car
        fields = '__all__'
        read_only_fields = ('owner',)

class ServiceSerializer(serializers.ModelSerializer):
    car_name = serializers.ReadOnlyField(source='car.name')
    car_current_mileage = serializers.ReadOnlyField(source='car.mileage')
    car_color = serializers.ReadOnlyField(source='car.color')

    class Meta:
        model = Service
        fields = '__all__'

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('id', 'username', 'email')

class UserRegistrationSerializer(serializers.ModelSerializer):
    # Always write only so it cannot be returned in API.
    password = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ('username', 'email', 'password')

    def create (self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password']
        )
        return user

class UserSettingsSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserSettings
        fields = '__all__'