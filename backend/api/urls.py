from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views import UserViewSet, AssignmentViewSet, ApprovalViewSet, ReportViewSet

router = DefaultRouter()
router.register(r"users", UserViewSet, basename="user")
router.register(r"assignments", AssignmentViewSet, basename="assignment")
router.register(r"approvals", ApprovalViewSet, basename="approval")
router.register(r"reports", ReportViewSet, basename="report")

urlpatterns = [
    path("", include(router.urls)),
]


