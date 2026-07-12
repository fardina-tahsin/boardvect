from django.db import models
from django.contrib.auth.models import User

def image_upload_path(instance, filename):
    return f'annotations/user_{instance.user.id}/{filename}'

class ImageAsset(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='images')
    image = models.ImageField(upload_to=image_upload_path)
    uploaded_at = models.DateTimeField(auto_now_add=True)

    def delete(self, *args, **kwargs):
        self.image.delete(save=False)
        super().delete(*args, **kwargs)

class AnnotationPolygon(models.Model):
    image_asset = models.ForeignKey(ImageAsset, on_delete=models.CASCADE, related_name='polygons')
    # normalized points: [{"x": 0.23, "y": 0.45}, ...]
    points = models.JSONField() 
    created_at = models.DateTimeField(auto_now_add=True)
