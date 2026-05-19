from rest_framework import viewsets, status, permissions
from rest_framework.parsers import MultiPartParser, FormParser, JSONParser
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth.models import User
from django.contrib.auth import authenticate
from django.shortcuts import get_object_or_404

from .models import Campaign, Donation, Comment, UserProfile
from .serializers import (
    CampaignListSerializer, CampaignDetailSerializer, CampaignCreateUpdateSerializer,
    DonationSerializer, CommentSerializer, UserSerializer, 
    UserRegisterSerializer, UserProfileSerializer
)
from .serializers import PaymentProofSerializer
from .models import PaymentProof
from .serializers import CryptoTransactionSerializer
from .models import CryptoTransaction


class WelcomeView(APIView):
    permission_classes = [permissions.AllowAny]
    
    def get(self, request):
        return Response({
            'message': 'Welcome to FundRaise API',
            'version': '1.0',
            'endpoints': {
                'auth': {
                    'register': '/api/auth/register/',
                    'login': '/api/auth/login/',
                },
                'campaigns': '/api/campaigns/',
                'donations': '/api/donations/',
                'comments': '/api/comments/',
                'users': '/api/users/',
            },
            'admin': '/admin/',
            'api_docs': '/api/',
        })


class IsOwnerOrReadOnly(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        if request.method in permissions.SAFE_METHODS:
            return True
        return obj.creator == request.user


class IsCommentOwnerOrReadOnly(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        if request.method in permissions.SAFE_METHODS:
            return True
        return obj.user == request.user


# Authentication Views
class RegisterView(APIView):
    def post(self, request):
        serializer = UserRegisterSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            refresh = RefreshToken.for_user(user)
            return Response({
                'message': 'User registered successfully',
                'user': UserSerializer(user).data,
                'refresh': str(refresh),
                'access': str(refresh.access_token),
            }, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class LoginView(APIView):
    def post(self, request):
        username = request.data.get('username')
        password = request.data.get('password')

        if not username or not password:
            return Response({'error': 'Username/email and password are required'}, status=status.HTTP_400_BAD_REQUEST)

        # Accept either username or email for login.
        login_username = username
        if '@' in username:
            matched = User.objects.filter(email__iexact=username).first()
            if matched:
                login_username = matched.username

        user = authenticate(request, username=login_username, password=password)
        if not user:
            return Response({'error': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)

        if not user.is_active:
            return Response({'error': 'Account is inactive'}, status=status.HTTP_401_UNAUTHORIZED)
        
        refresh = RefreshToken.for_user(user)
        return Response({
            'refresh': str(refresh),
            'access': str(refresh.access_token),
            'user': UserSerializer(user).data
        }, status=status.HTTP_200_OK)


# Campaign ViewSet
class CampaignViewSet(viewsets.ModelViewSet):
    queryset = Campaign.objects.all()
    permission_classes = [permissions.IsAuthenticatedOrReadOnly, IsOwnerOrReadOnly]
    # allow file uploads via multipart/form-data
    parser_classes = [MultiPartParser, FormParser, JSONParser]
    
    def get_serializer_class(self):
        if self.action == 'retrieve':
            return CampaignDetailSerializer
        elif self.action in ['create', 'update', 'partial_update']:
            return CampaignCreateUpdateSerializer
        return CampaignListSerializer
    
    def perform_create(self, serializer):
        serializer.save(creator=self.request.user)
    
    @action(detail=True, methods=['post'], permission_classes=[permissions.IsAuthenticated])
    def donate(self, request, pk=None):
        campaign = self.get_object()
        amount = request.data.get('amount')
        message = request.data.get('message', '')
        is_anonymous = request.data.get('is_anonymous', False)
        
        if not amount:
            return Response({'error': 'Amount is required'}, status=status.HTTP_400_BAD_REQUEST)
        
        try:
            amount = float(amount)
            if amount <= 0:
                raise ValueError
        except (ValueError, TypeError):
            return Response({'error': 'Invalid amount'}, status=status.HTTP_400_BAD_REQUEST)
        
        donation = Donation.objects.create(
            donor=request.user,
            campaign=campaign,
            amount=amount,
            message=message,
            is_anonymous=is_anonymous
        )
        
        campaign.current_amount += amount
        campaign.save()
        
        return Response(
            DonationSerializer(donation).data,
            status=status.HTTP_201_CREATED
        )
    
    @action(detail=True, methods=['post'], permission_classes=[permissions.IsAuthenticated])
    def comment(self, request, pk=None):
        campaign = self.get_object()
        content = request.data.get('content')
        
        if not content:
            return Response({'error': 'Content is required'}, status=status.HTTP_400_BAD_REQUEST)
        
        comment = Comment.objects.create(
            user=request.user,
            campaign=campaign,
            content=content
        )
        
        return Response(
            CommentSerializer(comment).data,
            status=status.HTTP_201_CREATED
        )
    
    @action(detail=False, methods=['get'], permission_classes=[permissions.IsAuthenticated])
    def my_campaigns(self, request):
        campaigns = Campaign.objects.filter(creator=request.user)
        serializer = self.get_serializer(campaigns, many=True)
        return Response(serializer.data)
    
    @action(detail=False, methods=['get'], permission_classes=[permissions.IsAuthenticated])
    def funded_campaigns(self, request):
        campaigns = Campaign.objects.filter(donations__donor=request.user).distinct()
        serializer = self.get_serializer(campaigns, many=True)
        return Response(serializer.data)


# Donation ViewSet
class DonationViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Donation.objects.all()
    serializer_class = DonationSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    
    @action(detail=False, methods=['get'], permission_classes=[permissions.IsAuthenticated])
    def my_donations(self, request):
        donations = Donation.objects.filter(donor=request.user)
        serializer = self.get_serializer(donations, many=True)
        return Response(serializer.data)


# Comment ViewSet
class CommentViewSet(viewsets.ModelViewSet):
    queryset = Comment.objects.all()
    serializer_class = CommentSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly, IsCommentOwnerOrReadOnly]
    
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


# User ViewSet
class UserViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    @action(detail=False, methods=['get'], permission_classes=[permissions.IsAuthenticated])
    def me(self, request):
        serializer = self.get_serializer(request.user)
        return Response(serializer.data)
    
    @action(detail=False, methods=['put'], permission_classes=[permissions.IsAuthenticated])
    def update_profile(self, request):
        user = request.user
        profile = user.profile
        
        user.first_name = request.data.get('first_name', user.first_name)
        user.last_name = request.data.get('last_name', user.last_name)
        user.email = request.data.get('email', user.email)
        user.save()
        
        profile.bio = request.data.get('bio', profile.bio)
        profile.avatar_url = request.data.get('avatar_url', profile.avatar_url)
        profile.phone_number = request.data.get('phone_number', profile.phone_number)
        profile.city = request.data.get('city', profile.city)
        profile.country = request.data.get('country', profile.country)
        profile.save()
        
        return Response(UserSerializer(user).data)


# PaymentProof viewset - allow users to upload external payment proofs
class PaymentProofViewSet(viewsets.ModelViewSet):
    queryset = PaymentProof.objects.all()
    serializer_class = PaymentProofSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class CryptoTransactionViewSet(viewsets.ModelViewSet):
    queryset = CryptoTransaction.objects.all()
    serializer_class = CryptoTransactionSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        # Users can only see their transactions
        return self.queryset.filter(user=self.request.user)

    def perform_create(self, serializer):
        # allow client to submit tx record; keep status pending by default
        serializer.save(user=self.request.user)
