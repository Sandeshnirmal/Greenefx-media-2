from django.contrib import admin
from .models import Student

@admin.register(Student)
class StudentAdmin(admin.ModelAdmin):
    list_display = ('name', 'course', 'created_at', 'updated_at')
    list_filter = ('course', 'created_at')
    search_fields = ('name', 'course', 'testimonial')
