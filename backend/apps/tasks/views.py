from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from .models import Task
from .serializers import TaskSerializer

class TaskViewSet(viewsets.ModelViewSet):
    serializer_class = TaskSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        queryset = Task.objects.filter(user=self.request.user)
        date_param = self.request.query_params.get('date', None)
        if date_param is not None:
            queryset = queryset.filter(due_date=date_param)
        return queryset

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)
