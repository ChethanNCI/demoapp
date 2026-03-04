from django.urls import path
from .views import (
    ExperienceList,
    ProjectList,
    EducationList,
    SkillList,
    VisitorCreate
)

urlpatterns = [
    path('experience/', ExperienceList.as_view()),
    path('projects/', ProjectList.as_view()),
    path('education/', EducationList.as_view()),
    path('skills/', SkillList.as_view()),
    path('visit/', VisitorCreate.as_view()),
]