from rest_framework import viewsets, status
from rest_framework.permissions import IsAuthenticated
from rest_framework.views import APIView
from rest_framework.response import Response
from .models import ImageAsset, AnnotationPolygon
from .serializers import ImageAssetSerializer, AnnotationPolygonSerializer

class ImageAssetViewSet(viewsets.ModelViewSet):
    serializer_class = ImageAssetSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return ImageAsset.objects.filter(user=self.request.user).prefetch_related('polygons')

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

class PolygonSaveView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, image_id):
        try:
            image_asset = ImageAsset.objects.get(id=image_id, user=request.user)
        except ImageAsset.DoesNotExist:
            return Response({"error": "Image asset not found"}, status=status.HTTP_404_NOT_FOUND)
        
        serializer = AnnotationPolygonSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(image_asset=image_asset)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class PolygonDeleteView(APIView):
    permission_classes = [IsAuthenticated]

    def delete(self, request, polygon_id):
        try:
            polygon = AnnotationPolygon.objects.get(id=polygon_id, image_asset__user=request.user)
            polygon.delete()
            return Response(status=status.HTTP_204_NO_CONTENT)
        except AnnotationPolygon.DoesNotExist:
            return Response({"error": "Polygon not found"}, status=status.HTTP_404_NOT_FOUND)
