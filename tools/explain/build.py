# Build an "Explain this" page from a problems.json file.
#   python3 build.py examples/unit-5-imf/problems.json  ->  ../../<slug>/index.html + figs/
# Problem kinds:
#   "imf"    : forces between two molecules of one formula (Lewis + bond type / polarity + 3-D / force picture)
#   "custom" : steps written by hand, figures copied from the json's folder (for big molecules)
# Every problem has a "try" formula (auto-checked new problem), or a hand-written "try" object for custom ones.
import json, os, sys, shutil
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from chem import Molecule
import draw

def build(spec_path):
    spec = json.load(open(spec_path)); src = os.path.dirname(os.path.abspath(spec_path))
    out = os.path.join(HERE, '..', '..', spec['slug']); figs = os.path.join(out, 'figs')
    os.makedirs(figs, exist_ok=True)
    P = {}
    for n, pr in enumerate(spec['problems'], 1):
        pid = pr['id']
        if pr['kind'] == 'imf':
            m = Molecule(pr['formula']); f = m.formula.lower()
            draw.save_lewis(m, f'{figs}/{f}_lewis.svg')
            has3d = draw.save_3d(m, f'{figs}/{f}_3d.svg')
            draw.save_pair(m, f'{figs}/{f}_pair.svg')
            steps = [
                {'h': '1 · Lewis structure and bond type', 'img': [f'{f}_lewis.svg'], 'p': [m.lewis_words()] + m.en_words()},
                {'h': '2 · Is the molecule polar?', 'img': [f'{f}_3d.svg'] if has3d else [], 'p': [m.polar_words()]},
                {'h': f'3 · Forces between two {m.name}', 'img': [f'{f}_pair.svg'], 'p': m.force_words(), 'forces': m.forces}]
            title = pr.get('title', f'{m.name} and {m.name}')
            q = pr.get('q', 'Draw the Lewis structure of each molecule. Draw every force between them with a dashed line and name it.')
        else:
            steps = pr['steps']; title = pr['title']; q = pr['q']
            for s in steps:
                for im in s.get('img', []): shutil.copy(os.path.join(src, im), figs)
        t = pr['try']
        if isinstance(t, str):
            tm = Molecule(t); tf = tm.formula.lower()
            a3 = draw.save_3d(tm, f'{figs}/{tf}_3d.svg'); draw.save_pair(tm, f'{figs}/{tf}_pair.svg')
            tr = {'q': f'Two {tm.name} molecules ({tm.lewis_words().split(" (")[0].replace("<b>", "").replace("</b>", "").rstrip(".")}). Which forces act between them?',
                  'img': '', 'ans': tm.forces, 'why': tm.why_short(), 'aimg': ([f'{tf}_3d.svg'] if a3 else []) + [f'{tf}_pair.svg']}
        else:
            tr = dict(t)
            for im in [tr.get('img')] + tr.get('aimg', []):
                if im: shutil.copy(os.path.join(src, im), figs)
        P[pid] = {'n': n, 'title': title, 'q': q, 'steps': steps, 'tr': tr}
    html = open(os.path.join(HERE, 'template.html')).read()
    html = html.replace('__DATA__', json.dumps(P, ensure_ascii=False)).replace('__META__', json.dumps(spec['meta'], ensure_ascii=False)).replace('__TITLE__', spec['meta']['title'])
    open(os.path.join(out, 'index.html'), 'w').write(html)
    print('built', os.path.normpath(out), len(P), 'problems')
    return os.path.normpath(out)

if __name__ == '__main__':
    build(sys.argv[1])
