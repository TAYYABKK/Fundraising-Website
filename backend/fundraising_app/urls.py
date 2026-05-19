from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    RegisterView, LoginView, CampaignViewSet, 
    DonationViewSet, CommentViewSet, UserViewSet
)
from .views import PaymentProofViewSet
from .views import CryptoTransactionViewSet

router = DefaultRouter()
router.register(r'campaigns', CampaignViewSet)
router.register(r'donations', DonationViewSet)
router.register(r'comments', CommentViewSet)
router.register(r'users', UserViewSet)
router.register(r'payment_proofs', PaymentProofViewSet)
router.register(r'crypto_transactions', CryptoTransactionViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('auth/register/', RegisterView.as_view(), name='register'),
    path('auth/login/', LoginView.as_view(), name='login'),
]
