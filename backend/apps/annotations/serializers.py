from rest_framework import serializers
from .models import ImageAsset, AnnotationPolygon

class AnnotationPolygonSerializer(serializers.ModelSerializer):
    class Meta:
        model = AnnotationPolygon
        fields = ['id', 'points']
        read_only_fields = ['id']

class ImageAssetSerializer(serializers.ModelSerializer):
    polygons = AnnotationPolygonSerializer(many=True, read_only=True)

    class Meta:
        model = ImageAsset
        fields = ['id', 'image', 'uploaded_at', 'polygons']
        read_only_fields = ['id', 'uploaded_at', 'polygons']
