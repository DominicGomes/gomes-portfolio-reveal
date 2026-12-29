from pypdf import PdfReader
r = PdfReader('c:/Users/USER/Desktop/Dominic-Gomes-Resume.pdf')
with open('D:\\Dominic\\gomes-portfolio-reveal\\extracted.txt', 'w', encoding='utf-8') as f:
    f.write('PAGES: %d\n' % len(r.pages))
    for i, p in enumerate(r.pages):
        text = p.extract_text() or ''
        f.write('---PAGE %d---\n' % (i+1))
        f.write(text)
        f.write('\n')
print('done')
