import os
import sys
from huggingface_hub import HfApi, login

print("=== Hugging Face Spaces Uploader ===")
print("Get your token from: https://huggingface.co/settings/tokens")
print("IMPORTANT: Token MUST have WRITE permissions!\n")

token = input("Paste your Access Token: ").strip()
login(token)

repo_id = input("Enter Space Name (e.g. Mahexhh22/CROWDAI): ").strip()

print("\nUploading all files and folders... This may take a few minutes...")

api = HfApi()
api.upload_folder(
    folder_path=".",
    repo_id=repo_id,
    repo_type="space",
    ignore_patterns=[
        ".git*", 
        "node_modules*", 
        ".vite*", 
        "venv*", 
        "__pycache__*",
        "*.pyc",
        "upload.py",
    ]
)

print(f"\n✅ Upload Complete!")
print(f"🌐 Your live URL: https://huggingface.co/spaces/{repo_id}")
print(f"\nIt will take 5-10 minutes for Docker to build. Watch progress at the URL above.")
input("Press Enter to exit...")
