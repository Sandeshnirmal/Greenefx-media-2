from django.db import models

# Create your models here.
class Service(models.Model):
    title = models.CharField(max_length=200)
    description = models.TextField()
    detail = models.TextField(null=True, blank=True)
    image = models.ImageField(upload_to='service_images/', null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title

class ShowReelVideo(models.Model):
    service = models.ForeignKey(Service, related_name='show_reel_videos', on_delete=models.CASCADE)
    video_url = models.URLField()
    caption = models.CharField(max_length=255, blank=True, null=True)
    order = models.IntegerField(default=0) # To allow ordering of videos

    class Meta:
        ordering = ['order']

    def __str__(self):
        return f"Show Reel for {self.service.title} - {self.caption or self.video_url}"
