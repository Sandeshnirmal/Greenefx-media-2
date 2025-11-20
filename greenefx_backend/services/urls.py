from django.urls import path
from .views import ServiceListCreate, ServiceRetrieveUpdateDestroy

urlpatterns = [
    path('services/', ServiceListCreate.as_view(), name='service-list-create'),
    path('services/<int:pk>/', ServiceRetrieveUpdateDestroy.as_view(), name='service-retrieve-update-destroy'),
]
