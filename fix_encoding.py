import os
import glob

def fix_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Define replacements
    replacements = {
        'â†—': '↗',
        'â†’': '→',
        'â€”': '—',
        'â†“': '↓',
        'Â©': '©',
        'â€¢': '•',
        'â† ': '←'
    }
    
    changed = False
    for old, new in replacements.items():
        if old in content:
            content = content.replace(old, new)
            changed = True
            
    if changed:
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(content)
        print(f"Fixed {filepath}")

html_files = glob.glob('*.html')
for f in html_files:
    fix_file(f)
