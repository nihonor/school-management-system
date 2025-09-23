from django.contrib import admin
from .models import User, Assignment, Approval, Report


@admin.register(User)
class UserAdmin(admin.ModelAdmin):
  list_display = ("id", "name", "email", "role", "department", "status", "join_date")


@admin.register(Assignment)
class AssignmentAdmin(admin.ModelAdmin):
  list_display = ("id", "title", "course", "due_date", "created_at")


@admin.register(Approval)
class ApprovalAdmin(admin.ModelAdmin):
  list_display = ("id", "title", "status")


@admin.register(Report)
class ReportAdmin(admin.ModelAdmin):
  list_display = ("id", "status", "created_at")


