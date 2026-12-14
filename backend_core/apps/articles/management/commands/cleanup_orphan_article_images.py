"""Management command to find and optionally delete orphan article images."""

import os
from pathlib import Path

from django.conf import settings
from django.core.management.base import BaseCommand

from apps.articles.models import Article


class Command(BaseCommand):
    help = "Lists (and with --delete removes) article cover/inline images not referenced by any Article."

    def add_arguments(self, parser):
        parser.add_argument(
            "--delete",
            action="store_true",
            help="Actually delete orphan files from MEDIA_ROOT (default is dry-run).",
        )

    def handle(self, *args, **options):
        media_root = Path(settings.MEDIA_ROOT)
        target_dirs = [media_root / "articles" / "covers", media_root / "articles" / "inline"]

        referenced_covers = set(
            Article.objects.exclude(cover_image="")
            .exclude(cover_image__isnull=True)
            .values_list("cover_image", flat=True)
        )
        all_contents = list(Article.objects.values_list("content", flat=True))
        combined_content = "\n".join(c for c in all_contents if c)

        orphans = []
        for directory in target_dirs:
            if not directory.exists():
                continue
            for root, _, files in os.walk(directory):
                for fname in files:
                    full_path = Path(root) / fname
                    rel_path = full_path.relative_to(media_root).as_posix()
                    if rel_path in referenced_covers or rel_path in combined_content:
                        continue
                    orphans.append((full_path, rel_path))

        if not orphans:
            self.stdout.write(self.style.SUCCESS("No orphan article images found."))
            return

        for full_path, rel_path in orphans:
            if options["delete"]:
                full_path.unlink(missing_ok=True)
                self.stdout.write(f"Deleted: {rel_path}")
            else:
                self.stdout.write(f"[Dry-run] Orphan: {rel_path}")

        action = "Deleted" if options["delete"] else "Found (dry-run)"
        self.stdout.write(self.style.SUCCESS(f"{action} {len(orphans)} orphan image(s)."))
