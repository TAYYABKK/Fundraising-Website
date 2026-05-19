"""Add image field to Campaign model"""
from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('fundraising_app', '0003_cryptotransaction'),
    ]

    operations = [
        migrations.AddField(
            model_name='campaign',
            name='image',
            field=models.ImageField(upload_to='campaign_images/', blank=True, null=True),
        ),
    ]
