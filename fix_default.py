import re

with open(r'c:\Users\pauls\Desktop\operazione-anzio\app.js', 'r', encoding='utf-8') as f:
    content = f.read()

# Find the last default entry and the closing ]};
marker = "chi se ne frega"
idx = content.find(marker)
if idx < 0:
    print("ERROR: marker not found")
    exit(1)

# Find the end of that line (the closing quote + comma)
line_end = content.find("\n", idx)
# The next lines should be "  ]\n};"
# Insert 4 new entries before the closing "  ]"

new_entries = """,
    'Sistemul nostru de deep learning a procesat cererea ta.\\n\\nRezultat: Un grafic complicat care arat\u0103 c\u0103 mare > munc\u0103.\\nConfiden\u021bi\u0103: 100%.\\nRecomandare: \u00centoarce-te la plaj\u0103.',
    'Am consultat baza de date a tuturor vacan\u021belor din istorie.\\n\\nConcluzia unanim\u0103: Problema ta se rezolv\u0103 cu un Aperol Spritz.\\nDac\u0103 nu, \u00eencearc\u0103 doi.',
    'Procesoarele mele lucreaz\u0103 la capacitate maxim\u0103...\\n\\n...dar s-au oprit ca s\u0103 admire apusul.\\n\u00cencearc\u0103 iar m\u00e2ine.\\nSau nu. E\u0219ti \u00een vacan\u021b\u0103.',
    'Interogare trimis\u0103 la sediul central Anzio AI.\\n\\nR\u0103spuns primit: "L\u0103sa\u021bi-ne \u00een pace, suntem la mare."\\n\u00cen concluzie: F\u0103 la fel.'"""

# Find the comma at the end of the last entry line  
# The content after the last entry before "]" 
last_quote_end = content.find("',", idx)
# Insert after that ',
insert_pos = last_quote_end + 2  # after the comma

# Check what comes after
after = content[insert_pos:insert_pos+20]
print(f"After insert pos: {repr(after)}")

content = content[:insert_pos] + new_entries + content[insert_pos:]

with open(r'c:\Users\pauls\Desktop\operazione-anzio\app.js', 'w', encoding='utf-8') as f:
    f.write(content)

print("SUCCESS: Added 4 new default entries")

# Verify count
with open(r'c:\Users\pauls\Desktop\operazione-anzio\app.js', 'r', encoding='utf-8') as f:
    c = f.read()
ds = c.find('default: [')
de = c.find('];', ds)
section = c[ds:de]
count = section.count("    '")
print(f"Total default entries: {count}")
