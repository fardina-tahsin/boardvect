from io import BytesIO
from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from django.core.files.base import ContentFile
from PIL import Image, ImageDraw, ImageFont
from apps.annotations.models import ImageAsset

User = get_user_model()

class Command(BaseCommand):
    help = 'Seed 10 numbered brain-scan-style PNG images for a demo user'

    def add_arguments(self, parser):
        parser.add_argument('--user', type=str, default='admin', help='Username to assign images to')

    def handle(self, *args, **options):
        username = options['user']
        try:
            user = User.objects.get(username=username)
        except User.DoesNotExist:
            self.stdout.write(self.style.ERROR(f'User "{username}" not found'))
            return

        existing = ImageAsset.objects.filter(user=user).count()
        if existing >= 10:
            self.stdout.write(self.style.WARNING(f'User "{username}" already has {existing} images. Skipping seed.'))
            return

        colors = [
            ('#1a1a2e', '#16213e'), ('#0f3460', '#1a1a2e'), ('#533483', '#16213e'),
            ('#e94560', '#0f3460'), ('#f5a623', '#533483'), ('#7ed321', '#1a1a2e'),
            ('#50e3c2', '#16213e'), ('#4a90e2', '#0f3460'), ('#d0021b', '#533483'),
            ('#9013fe', '#e94560'),
        ]
        size = (512, 512)

        for i in range(1, 11):
            img = Image.new('RGB', size, colors[i-1][0])
            draw = ImageDraw.Draw(img)

            # Draw a crosshair
            cx, cy = size[0] // 2, size[1] // 2
            draw.line([(cx - 60, cy), (cx + 60, cy)], fill=colors[i-1][1], width=2)
            draw.line([(cx, cy - 60), (cx, cy + 60)], fill=colors[i-1][1], width=2)
            draw.ellipse([cx - 40, cy - 40, cx + 40, cy + 40], outline=colors[i-1][1], width=2)

            # Draw slice number
            draw.text((cx - 15, cy + 60), str(i), fill='white', stroke_width=1, stroke_color='black')

            # Add some random "scan" artifacts
            for _ in range(12):
                x, y = __import__('random').randint(50, 462), __import__('random').randint(50, 462)
                r = __import__('random').randint(8, 25)
                draw.ellipse([x - r, y - r, x + r, y + r], outline=colors[i-1][1], width=1)

            buffer = BytesIO()
            img.save(buffer, format='PNG')
            file_name = f'{i:02d}.png'

            asset = ImageAsset(user=user)
            asset.image.save(file_name, ContentFile(buffer.getvalue()), save=True)
            self.stdout.write(self.style.SUCCESS(f'Created {file_name} for {username}'))

        self.stdout.write(self.style.SUCCESS(f'Seeded 10 images for user "{username}"'))
