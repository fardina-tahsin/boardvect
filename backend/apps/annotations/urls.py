from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ImageAssetViewSet, PolygonSaveView, PolygonDeleteView

router = DefaultRouter()
router.register(r'images', ImageAssetViewSet, basename='imageasset')

urlpatterns = [
    path('', include(router.urls)),
    path('images/<int:image_id>/polygons/', PolygonSaveView.as_view(), name='save_polygon'),
    path('polygons/<int:polygon_id>/', PolygonDeleteView.as_view(), name='delete_polygon'),
]
