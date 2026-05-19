from django.contrib import admin
from .models import Campaign, Donation, Comment, UserProfile, PaymentProof
from .models import CryptoTransaction

@admin.register(Campaign)
class CampaignAdmin(admin.ModelAdmin):
    list_display = ['title', 'creator', 'goal_amount', 'current_amount', 'category', 'created_at']
    list_filter = ['category', 'created_at', 'is_active']
    search_fields = ['title', 'description', 'creator__username']

@admin.register(Donation)
class DonationAdmin(admin.ModelAdmin):
    list_display = ['donor', 'campaign', 'amount', 'created_at']
    list_filter = ['created_at', 'campaign']
    search_fields = ['donor__username', 'campaign__title']

@admin.register(Comment)
class CommentAdmin(admin.ModelAdmin):
    list_display = ['user', 'campaign', 'created_at']
    list_filter = ['created_at', 'campaign']
    search_fields = ['user__username', 'campaign__title']

@admin.register(UserProfile)
class UserProfileAdmin(admin.ModelAdmin):
    list_display = ['user', 'city', 'country', 'total_donated']
    search_fields = ['user__username', 'city', 'country']


@admin.register(PaymentProof)
class PaymentProofAdmin(admin.ModelAdmin):
    list_display = ['user', 'country', 'payment_method', 'created_at']
    search_fields = ['user__username', 'country', 'payment_method']


@admin.register(CryptoTransaction)
class CryptoTransactionAdmin(admin.ModelAdmin):
    list_display = ['user', 'tx_hash', 'to_address', 'amount_eth', 'status', 'created_at']
    search_fields = ['user__username', 'tx_hash', 'to_address']
