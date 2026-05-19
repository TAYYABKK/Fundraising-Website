from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Campaign, Donation, Comment, UserProfile, PaymentProof


class UserProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserProfile
        fields = ['bio', 'avatar_url', 'phone_number', 'city', 'country', 'total_donated']


class UserSerializer(serializers.ModelSerializer):
    profile = UserProfileSerializer(read_only=True)
    
    class Meta:
        model = User
        fields = ['id', 'username', 'email', 'first_name', 'last_name', 'profile']


class UserRegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8)
    password_confirm = serializers.CharField(write_only=True, min_length=8)
    
    class Meta:
        model = User
        fields = ['username', 'email', 'password', 'password_confirm', 'first_name', 'last_name']
    
    def validate(self, data):
        if data['password'] != data['password_confirm']:
            raise serializers.ValidationError({'password': 'Passwords must match.'})
        return data
    
    def create(self, validated_data):
        validated_data.pop('password_confirm')
        user = User.objects.create_user(**validated_data)
        UserProfile.objects.create(user=user)
        return user


class CommentSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)
    
    class Meta:
        model = Comment
        fields = ['id', 'user', 'content', 'created_at', 'updated_at']


class DonationSerializer(serializers.ModelSerializer):
    donor = UserSerializer(read_only=True)
    
    class Meta:
        model = Donation
        fields = ['id', 'donor', 'amount', 'message', 'created_at', 'is_anonymous']


class CampaignListSerializer(serializers.ModelSerializer):
    creator = UserSerializer(read_only=True)
    progress_percentage = serializers.SerializerMethodField()
    donation_count = serializers.SerializerMethodField()
    image_url = serializers.SerializerMethodField()
    
    class Meta:
        model = Campaign
        fields = ['id', 'title', 'description', 'goal_amount', 'current_amount', 'category', 
                  'image_url', 'created_at', 'creator', 'progress_percentage', 'is_active', 'donation_count']
    
    def get_progress_percentage(self, obj):
        return obj.get_progress_percentage()
    
    def get_donation_count(self, obj):
        return obj.donations.count()
    
    def get_image_url(self, obj):
        # Prefer uploaded image, fall back to external URL
        request = self.context.get('request')
        if hasattr(obj, 'image') and obj.image:
            try:
                if request is not None:
                    return request.build_absolute_uri(obj.image.url)
                return obj.image.url
            except Exception:
                return None
        return obj.image_url


class CampaignDetailSerializer(serializers.ModelSerializer):
    creator = UserSerializer(read_only=True)
    comments = CommentSerializer(many=True, read_only=True)
    donations = DonationSerializer(many=True, read_only=True)
    progress_percentage = serializers.SerializerMethodField()
    donation_count = serializers.SerializerMethodField()
    image_url = serializers.SerializerMethodField()
    
    class Meta:
        model = Campaign
        fields = ['id', 'title', 'description', 'goal_amount', 'current_amount', 'category', 
                  'image_url', 'created_at', 'updated_at', 'end_date', 'creator', 'comments', 
                  'donations', 'progress_percentage', 'is_active', 'donation_count']
    
    def get_progress_percentage(self, obj):
        return obj.get_progress_percentage()
    
    def get_donation_count(self, obj):
        return obj.donations.count()
    
    def get_image_url(self, obj):
        request = self.context.get('request')
        if hasattr(obj, 'image') and obj.image:
            try:
                if request is not None:
                    return request.build_absolute_uri(obj.image.url)
                return obj.image.url
            except Exception:
                return None
        return obj.image_url


class CampaignCreateUpdateSerializer(serializers.ModelSerializer):
    # Accept uploaded image as a file field
    image = serializers.ImageField(required=False, allow_null=True)
    class Meta:
        model = Campaign
        fields = ['id', 'title', 'description', 'goal_amount', 'category', 'image_url', 'image', 'end_date']
        read_only_fields = ['id']
        extra_kwargs = {
            'image_url': {'required': False, 'allow_blank': True, 'allow_null': True},
            'end_date': {'required': False, 'allow_null': True},
        }

    def to_representation(self, instance):
        # reuse CampaignDetailSerializer/Listing representation logic if needed
        data = super().to_representation(instance)
        # ensure image_url returned points to uploaded image if present
        if instance.image and hasattr(instance.image, 'url'):
            request = self.context.get('request')
            if request is not None:
                data['image_url'] = request.build_absolute_uri(instance.image.url)
            else:
                data['image_url'] = instance.image.url
        return data


class PaymentProofSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)

    class Meta:
        model = PaymentProof
        fields = ['id', 'user', 'country', 'payment_method', 'proof_file', 'message', 'created_at']
        read_only_fields = ['id', 'user', 'created_at']


class CryptoTransactionSerializer(serializers.ModelSerializer):
    user = UserSerializer(read_only=True)

    class Meta:
        model = __import__('fundraising_app.models', fromlist=['CryptoTransaction']).CryptoTransaction
        fields = ['id', 'user', 'tx_hash', 'to_address', 'amount_eth', 'chain_id', 'status', 'created_at']
        read_only_fields = ['id', 'user', 'created_at', 'status']
