from django.db import models


class User(models.Model):
    ROLE_CHOICES = [
        ("admin", "Admin"),
        ("teacher", "Teacher"),
        ("student", "Student"),
        ("hod", "Head of Department"),
        ("finance", "Finance"),
    ]
    name = models.CharField(max_length=120)
    email = models.EmailField(unique=True)
    role = models.CharField(max_length=20, choices=ROLE_CHOICES)
    department = models.CharField(max_length=120)
    status = models.CharField(max_length=20, default="Pending")
    join_date = models.DateField(auto_now_add=True)
    last_login = models.CharField(max_length=64, default="Never")

    def __str__(self) -> str:  # pragma: no cover
        return f"{self.name} ({self.role})"


class Assignment(models.Model):
    title = models.CharField(max_length=200)
    course = models.CharField(max_length=50)
    due_date = models.DateField(null=True, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self) -> str:  # pragma: no cover
        return self.title


class Approval(models.Model):
    title = models.CharField(max_length=200)
    status = models.CharField(max_length=20, default="pending")


class Report(models.Model):
    status = models.CharField(max_length=20, default="generated")
    created_at = models.DateTimeField(auto_now_add=True)


