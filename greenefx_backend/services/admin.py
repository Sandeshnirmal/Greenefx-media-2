from django.contrib import admin
from .models import Service, ShowReelVideo

class ShowReelVideoInline(admin.TabularInline):
    model = ShowReelVideo
    extra = 1 # Number of empty forms to display

@admin.register(Service)
class ServiceAdmin(admin.ModelAdmin):
    list_display = ('title', 'created_at', 'updated_at')
    search_fields = ('title', 'description')
    inlines = [ShowReelVideoInline]

@admin.register(ShowReelVideo)
class ShowReelVideoAdmin(admin.ModelAdmin):
    list_display = ('service', 'video_url', 'caption', 'order')
    list_filter = ('service',)
    search_fields = ('video_url', 'caption')
