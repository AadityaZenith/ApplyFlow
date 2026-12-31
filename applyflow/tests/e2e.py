from playwright.sync_api import sync_playwright
import os,time
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page();g.goto('file://'+os.path.abspath('tests/demo.html'));g.add_script_tag(path='page.js')
    t=time.time();f=g.evaluate('__af.scan()');print('scan ms',round((time.time()-t)*1000),[x['label'] for x in f])
    print(g.evaluate("__af.fill([{i:0,value:'Asha Verma'},{i:1,value:'asha@example.com'}])"));print('undone',g.evaluate('__af.undo()'))
