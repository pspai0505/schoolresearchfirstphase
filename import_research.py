import json,re
from pathlib import Path
from docx import Document
p=Document('/Users/shreyprisms/Downloads/some previous researches.docx').paragraphs
sections={0:'Applied Engineering',199:'Applied Physics',222:'Biology',244:'Chemistry and Materials Science',269:'Computer Science and Artificial Intelligence',318:'Environmental Sustainability',341:'Mathematics and Statistics',363:'Neuroscience'}
titles=[1,24,47,66,98,121,145,168,171,175,178,181,185,188,191,194,200,203,207,210,213,217,223,226,235,238,241,245,248,251,254,257,260,263,266,270,273,284,287,301,304,308,311,314,319,322,326,329,337,342,345,348,351,354,357,360,364,367,371,374,377,380,383]
records=[]
for n,i in enumerate(titles):
 end=min([x for x in [*titles[n+1:n+2],*sections,len(p)] if x>i])
 chunks=[x.text.strip().replace('\u200b','') for x in p[i+1:end] if x.text.strip()]
 abstract=(' ' if i<168 else '\n\n').join(chunks)
 abstract=re.sub(r'^Abstract\s*[-–—]\s*','',abstract)
 department=sections[max(x for x in sections if x<i)]
 records.append({'department':department,'title':p[i].text.strip(),'abstract':abstract})
samples=[
 ('Biology','Sample project: How Light Direction Affects Seedling Growth','This is an illustrative sample, not an actual PRISMS research project.\n\nThis proposed investigation asks how the direction of a light source influences seedling growth. Seedlings would be grown under the same watering, temperature, and soil conditions, with light supplied from above or from one side. Daily photographs would be used to compare stem angle and height.\n\nThe study would explore how plants respond to light and how experimental controls help isolate a single variable. No results are claimed.'),
 ('Computer Science and Artificial Intelligence','Sample project: Comparing Maze-Solving Algorithms','This is an illustrative sample, not an actual PRISMS research project.\n\nThis proposed investigation compares breadth-first search and depth-first search on a set of generated mazes. Maze size and obstacle density would be varied while measuring the number of cells visited and the length of each solution.\n\nThe aim would be to understand how the structure of a problem changes an algorithm’s performance. No results are claimed.'),
 ('Mathematics and Statistics','Sample project: Modeling Waiting Times in a Lunch Queue','This is an illustrative sample, not an actual PRISMS research project.\n\nThis proposed investigation uses a simple simulation to explore how arrival rate and service time affect waiting times in a lunch queue. Different arrival patterns would be compared while keeping the average service time constant.\n\nThe model would help frame questions about variability, assumptions, and the limitations of mathematical representations. No results are claimed.')]
records.extend(dict(department=d,title=t,abstract=a) for d,t,a in samples)
data={'departments':list(sections.values()),'projects':records}
Path('outputs/prisms-research-archive/dist/archive.json').write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n')
print(f'Imported {len(titles)} supplied projects plus {len(samples)} samples across {len(sections)} departments.')
