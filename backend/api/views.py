from rest_framework import generics
from .models import Visitor
from .models import Experience, Project, Education, Skill
from rest_framework.views import APIView
from rest_framework import generics
from rest_framework.response import Response
from rest_framework import status
from .serializers import (
    ExperienceSerializer,
    ProjectSerializer,
    EducationSerializer,
    SkillSerializer,
    VisitorSerializer
)


class ExperienceList(generics.ListAPIView):
    queryset = Experience.objects.all()
    serializer_class = ExperienceSerializer


class ProjectList(generics.ListAPIView):
    queryset = Project.objects.all()
    serializer_class = ProjectSerializer


class EducationList(generics.ListAPIView):
    queryset = Education.objects.all()
    serializer_class = EducationSerializer


class SkillList(generics.ListAPIView):
    queryset = Skill.objects.all()
    serializer_class = SkillSerializer

class VisitorCreate(APIView):
    def post(self, request):
        ip = request.META.get('REMOTE_ADDR')
        user_agent = request.META.get('HTTP_USER_AGENT')

        Visitor.objects.create(
            ip_address=ip,
            user_agent=user_agent
        )

        total = Visitor.objects.count()

        return Response({"total_visitors": total})