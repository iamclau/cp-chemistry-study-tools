# Drawings from a chem.Molecule: 2-D Lewis structure (with δ labels), shaded 3-D polarity model, and two-molecule force picture.
import math, re
import lewis2d as L, model3d as M3
from chem import EN

RED = L.RED
LIG = {(1, 0): [0], (2, 0): [180, 0], (2, 1): [210, 330], (2, 2): [210, 330], (2, 3): [180, 0],
       (3, 0): [90, 210, 330], (3, 1): [210, 330, 270], (3, 2): [90, 270, 0], (4, 0): [90, 270, 180, 0],
       (4, 1): [90, 270, 180, 0], (4, 2): [90, 270, 180, 0], (5, 0): [90, 270, 0, 150, 210],
       (5, 1): [90, 180, 0, 225, 315], (6, 0): [90, 270, 0, 180, 45, 225]}
CLP = {(2, 1): [90], (2, 2): [60, 120], (2, 3): [60, 120, 270], (3, 1): [90], (3, 2): [150, 210],
       (4, 1): [45], (4, 2): [45, 225], (5, 1): [270]}

def _angles(m):
    if m.diatomic: return [0], []
    k = (m.n, m.clp); return list(LIG[k]), list(CLP.get(k, []))

def lewis(m, rot=0, deltas=True):
    """returns (lewis2d.Mol, info) ; atom keys: 'c' centre, 'L0'.. ligands"""
    la, lp = _angles(m); la = [a + rot for a in la]; lp = [a + rot for a in lp]
    g = L.Mol(); g.atom('c', 0, 0, m.center)
    if m.diatomic: g.lp('c', *[rot + 180 + d for d in {0: [], 1: [0], 2: [-60, 60], 3: [-90, 0, 90]}[m.clp]])
    else: g.lp('c', *lp)
    for i, (x, a) in enumerate(zip(m.ligs, la)):
        R = 80 if x == 'H' else 95
        r = math.radians(a); k = f'L{i}'
        g.atom(k, R * math.cos(r), -R * math.sin(r), x); g.bond('c', k, m.order[i])
        if m.lig_lp[i]: g.auto_lp(k, m.lig_lp[i], a + 180)
    info = {'lig': la, 'lp': lp}
    dl = {}
    if deltas:
        for b in m.bonds:
            if b['kind'] == 'nonpolar': continue
            neg = b['neg']
            for i, x in enumerate(m.ligs):
                if x == b['b']: dl[f'L{i}'] = '−' if neg == x else '+'
            dl['c'] = '−' if neg == m.center else '+'
    return g, info, dl

def _free_dir(taken, prefer=(45, 135, 315, 225, 90, 0, 180, 270)):
    def gap(a): return min(abs((a - t + 180) % 360 - 180) for t in taken) if taken else 180
    return max(prefer, key=lambda a: (gap(a), -prefer.index(a)))

def render(g, info, dl, pad=40, only=None):
    W, H, b = g.render(pad)
    xs = [a[0] for a in g.atoms.values()]; ys = [a[1] for a in g.atoms.values()]
    x0, y0 = min(xs) - pad - 20, min(ys) - pad - 20
    P = lambda k: (g.atoms[k][0] - x0, g.atoms[k][1] - y0)
    for k, sg in dl.items():
        if only is not None and k not in only: continue
        x, y = P(k)
        taken = [a % 360 for a in g.lps[k]]
        if k == 'c': taken += info['lig']
        else: taken.append((info['lig'][int(k[1:])] + 180) % 360)   # the bond back to the centre
        if only is not None:   # anchor atoms: prefer above, else the nearest free side
            d = _free_dir(taken, prefer=(90, 60, 120, 270, 240, 300)); rr = 42 if g.lps[k] else 32
        else:
            d = _free_dir(taken); rr = 42 if g.lps[k] else 34
        r = math.radians(d); b += L.t(x + rr * math.cos(r), y - rr * math.sin(r) + 7, 'δ' + sg, 20, 'bold', c=RED)
    return W, H, b, P

def save_lewis(m, path, deltas=True):
    W, H, b, _ = render(*lewis(m, deltas=deltas))
    open(path, 'w').write(L.svg(W, H, b))

# ---------- two molecules and the force between them ----------
def _rot_to(angle, target): return target - angle

def pair_orient(m):
    """choose rotations + anchor atoms for (left, right) copies"""
    la, lp = _angles(m)
    if m.diatomic:
        # left: δ− (or any) atom on the right end; right: δ+ (or any) atom on the left end
        neg_is_lig = m.bonds[0]['neg'] == m.ligs[0]
        if m.forces[2] or m.forces[1]:
            # left shows its δ+ atom (H) on the right? use H-bond / dipole convention: left δ+ -> right δ−
            if neg_is_lig:  # e.g. HCl (centre H δ+, lig Cl δ−): left Cl-on-right, right H-on-left
                return (0, 'L0'), (0, 'c')
            return (180, 'c'), (180, 'L0')
        return (0, 'L0'), (0, 'c')
    hs = [i for i, x in enumerate(m.ligs) if x == 'H']
    if m.forces[2] or (m.forces[1] and hs and EN[m.center] > EN['H'] and m.clp):
        # H on the left points right; a lone pair on the right centre points left
        left = (_rot_to(la[hs[0]], 0), f'L{hs[0]}')
        right = (_rot_to(lp[0], 180), 'c')
        return left, right
    if m.forces[1]:
        neg = [i for i, x in enumerate(m.ligs) if EN[x] > EN[m.center]]
        pos = [i for i, x in enumerate(m.ligs) if EN[x] < EN[m.center]]
        left = (_rot_to(la[neg[0]], 0), f'L{neg[0]}')
        if pos: right = (_rot_to(la[pos[0]], 180), f'L{pos[0]}')
        else:   # point the open side of the δ+ centre at the left molecule
            taken = la + lp
            best = max(range(0, 360, 15), key=lambda a: min(abs((a - t + 180) % 360 - 180) for t in taken))
            right = (_rot_to(best, 180), 'c')
        return left, right
    return (_rot_to(la[0], 0), 'L0'), (_rot_to(la[-1] if len(la) > 1 else la[0], 180), f'L{len(la) - 1}' if len(la) > 1 else 'L0')

def save_pair(m, path, label=True, q=False):
    (r1, a1), (r2, a2) = pair_orient(m)
    keep = None if max(i for i, v in enumerate(m.forces) if v) else set()
    A = render(*lewis(m, r1), only={a1} if keep is None else keep); B = render(*lewis(m, r2), only={a2} if keep is None else keep)
    lab = '?' if q else {2: 'hydrogen bond', 1: 'dipole–dipole', 0: 'London dispersion'}[max(i for i, v in enumerate(m.forces) if v)]
    (W1, H1, b1, P1), (W2, H2, b2, P2) = A, B
    ax, ay = P1(a1); bx, by = P2(a2)
    top = max(ay, by) + 10; o1, o2 = top - ay, top - by
    Hm = max(H1 + o1, H2 + o2) + 4; gap = 120; x2 = W1 + gap
    s = f'<g transform="translate(0,{o1:.0f})">{b1}</g><g transform="translate({x2},{o2:.0f})">{b2}</g>'
    sx, ex = ax + 30, x2 + bx - 30
    s += L.ln(sx, top, ex, top, RED, 4, '10 7') + L.t((sx + ex) / 2, top - 14, lab, 18, 'bold', c=RED)
    open(path, 'w').write(L.svg(x2 + W2, Hm + 4, s))

# ---------- 3-D polarity model ----------
VIEW = {'lin': (0, 0), 'tri': (0, 0), 'tet': (-28, 18), 'bent': (-40, 12), 'tbp': (15, 30), 'oct': (-30, 24)}
def save_3d(m, path):
    if m.diatomic: return False
    geo = {2: 'lin', 3: 'tri', 4: 'tet', 5: 'tbp', 6: 'oct'}[m.domains]
    if (m.domains, m.clp) == (4, 2): geo = 'bent'
    g = M3.star(m.center, m.ligs, geo, m.clp)
    net = [0, 0, 0]
    for i, j in g.bd:
        a, b = g.at[i], g.at[j]; d = EN[b[0]] - EN[a[0]]
        for k in range(3): net[k] += (b[1][k] - a[1][k]) * d
    mag = math.sqrt(sum(c * c for c in net))
    M3.polarity(g, tuple(c / mag for c in net) if (m.polar and mag > 0.05) else None)
    az, el = VIEW[geo]
    if (m.domains, m.clp) == (5, 3): az, el = -15, 38
    M3.OUT = ''; M3.render(g, path, az, el)
    x = open(path).read(); P = 34
    mm = re.search(r'viewBox="0 0 ([\d.]+) ([\d.]+)" width="[\d.]+" height="[\d.]+"', x)
    w, h = float(mm.group(1)), float(mm.group(2))
    x = x.replace(mm.group(0), f'viewBox="{-P} {-P} {w + 2 * P:.0f} {h + 2 * P:.0f}" width="{w + 2 * P:.0f}" height="{h + 2 * P:.0f}"')
    x = x.replace('<rect width="100%" height="100%" fill="#fff"/>', f'<rect x="{-P}" y="{-P}" width="{w + 2 * P:.0f}" height="{h + 2 * P:.0f}" fill="#fff"/>')
    open(path, 'w').write(x); return True
