import os
import glob

html_files = glob.glob('*.html')
for file in html_files:
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    if 'rel="icon"' not in content:
        # replace <title> tag
        new_content = content.replace('</title>', '</title>\n  <link rel="icon" type="image/svg+xml" href="assets/favicon.svg">')
        with open(file, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f"Updated {file}")
