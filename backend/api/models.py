from django.db import models
from django.utils import timezone


class Experience(models.Model):
    company = models.CharField(max_length=200)
    location = models.CharField(max_length=200)
    role = models.CharField(max_length=200)
    start_date = models.DateField()
    end_date = models.DateField(null=True, blank=True)
    description = models.TextField()

    def __str__(self):
        return self.company


class Project(models.Model):
    title = models.CharField(max_length=200)
    tech_stack = models.TextField()
    start_date = models.DateField()
    end_date = models.DateField()
    description = models.TextField()

    def __str__(self):
        return self.title


class Education(models.Model):
    degree = models.CharField(max_length=200)
    institution = models.CharField(max_length=200)
    location = models.CharField(max_length=200)
    start_date = models.DateField()
    end_date = models.DateField()

    def __str__(self):
        return self.degree


class Skill(models.Model):
    category = models.CharField(max_length=200)
    skills = models.TextField()

    def __str__(self):
        return self.category


class Visitor(models.Model):
    ip_address = models.GenericIPAddressField()
    user_agent = models.TextField()
    visited_at = models.DateTimeField(default=timezone.now)

    def __str__(self):
        return f"{self.ip_address} - {self.visited_at}"