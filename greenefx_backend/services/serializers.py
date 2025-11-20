from rest_framework import serializers
from .models import Service, ShowReelVideo

class ShowReelVideoSerializer(serializers.ModelSerializer):
    class Meta:
        model = ShowReelVideo
        fields = ['id', 'video_url', 'caption', 'order']

class ServiceSerializer(serializers.ModelSerializer):
    show_reel_videos = ShowReelVideoSerializer(many=True, read_only=True)

    class Meta:
        model = Service
        fields = '__all__'
