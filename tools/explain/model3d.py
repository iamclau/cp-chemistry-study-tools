# 3-D ball-and-stick drawings in the style of Ian's Unit 5 exam keys -> quiz/afigs/3d_*.svg
# shaded grey atoms (central atom darker), white lone-pair lobes, red angle arcs, red dipole arrows, blue net dipole
import math, os
OUT = './figs/'
RED = '#c00000'; BLUE = '#1d4ed8'
F = 'font-family="Arial,Helvetica,sans-serif"'
EN = {'H': 2.1, 'C': 2.5, 'N': 3.0, 'O': 3.5, 'F': 4.0, 'Cl': 3.0, 'Br': 2.8, 'I': 2.5, 'S': 2.5, 'P': 2.1, 'Se': 2.4, 'Xe': 2.6, 'B': 2.0, 'Si': 1.8, 'As': 2.0}

def norm(v):
    l = math.sqrt(sum(c * c for c in v)); return [c / l for c in v]
def add(a, b, k=1): return [a[i] + k * b[i] for i in range(3)]
def sub(a, b): return [a[i] - b[i] for i in range(3)]

T = math.radians(109.47)
GEO = {
    'lin': [(1, 0, 0), (-1, 0, 0)],
    'tri': [(math.cos(math.radians(a)), math.sin(math.radians(a)), 0) for a in (90, 210, 330)],
    'tet': [(0, 1, 0)] + [(math.sin(T) * math.cos(math.radians(p)), math.cos(T), math.sin(T) * math.sin(math.radians(p))) for p in (90, 210, 330)],
    # trigonal bipyramid: 3 equatorial first (lone pairs go there), then 2 axial
    'bent': [(0, .577, .8165), (0, .577, -.8165), (.8165, -.577, 0), (-.8165, -.577, 0)],
    'tbp': [(math.cos(math.radians(p)), 0, math.sin(math.radians(p))) for p in (0, 120, 240)] + [(0, 1, 0), (0, -1, 0)],
    # octahedral: axial first (lone pairs go there), then the square
    'oct': [(0, 1, 0), (0, -1, 0), (1, 0, 0), (-1, 0, 0), (0, 0, 1), (0, 0, -1)],
}

class M:
    def __init__(s): s.at = []; s.bd = []; s.lp = []; s.arcs = []; s.dip = []; s.net = None; s.delta = []
    def a(s, lab, p, central=False):
        s.at.append([lab, list(p), central]); return len(s.at) - 1

def star(center, ligs, geo, nlp=0, slots=None):
    """ligs = list of labels; lone pairs fill the first nlp slots of the geometry (tet: top; tbp: equatorial; oct: axial)"""
    m = M(); c = m.a(center, (0, 0, 0), True)
    dirs = [norm(d) for d in GEO[geo]]
    if slots: dirs = [dirs[i] for i in slots]
    if geo == 'tbp' and nlp == 3: order = [0, 1, 2, 3, 4]
    else: order = list(range(len(dirs)))
    lpd = [dirs[i] for i in order[:nlp]]; ld = [dirs[i] for i in order[nlp:]]
    if geo == 'oct' and nlp == 0: ld = dirs
    for d in lpd: m.lp.append((c, d))
    for lab, d in zip(ligs, ld):
        L = 1.55 if lab != 'H' else 1.25
        i = m.a(lab, [x * L for x in d]); m.bd.append((c, i))
    return m

def polarity(m, net=None):
    """dipole arrow on every bond with ΔEN ≥ 0.4 (class rule), pointing to the more electronegative atom; δ labels"""
    for i, j in m.bd:
        a, b = m.at[i][0], m.at[j][0]
        d = EN.get(a, 2.5) - EN.get(b, 2.5)
        if abs(d) >= 0.4 - 1e-9:
            hi, lo = (i, j) if d > 0 else (j, i)
            m.dip.append((lo, hi))
            for k, sgn in ((hi, '−'), (lo, '+')):
                if ('δ' + sgn, k) not in m.delta: m.delta.append(('δ' + sgn, k))
    m.net = net

def render(m, name, az=-28, el=18, scale=95, angle=None, W=None, H=None):
    ca, sa = math.cos(math.radians(az)), math.sin(math.radians(az))
    ce, se = math.cos(math.radians(el)), math.sin(math.radians(el))
    def P(p):
        x, y, z = p
        x1, z1 = x * ca + z * sa, -x * sa + z * ca          # turn about y
        y2, z2 = y * ce - z1 * se, y * se + z1 * ce         # tilt about x
        return [x1 * scale, -y2 * scale, z2]
    pts = [P(a[1]) for a in m.at]
    lps = []
    for (i, d) in m.lp:
        tip = P(add(m.at[i][1], d, 1.15)); base = pts[i]
        lps.append((i, d, base, tip))
    # bounds
    xs = [p[0] for p in pts] + [t[3][0] for t in lps]; ys = [p[1] for p in pts] + [t[3][1] for t in lps]
    pad = 42
    x0, y0 = min(xs) - pad, min(ys) - pad
    Wd = (max(xs) - min(xs)) + 2 * pad; Hd = (max(ys) - min(ys)) + 2 * pad
    if m.net: y0 -= 40; Hd += 40
    X = lambda p: p[0] - x0; Y = lambda p: p[1] - y0
    defs = ('<defs>'
            '<radialGradient id="gO" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#bdbdbd"/><stop offset="1" stop-color="#5a5a5a"/></radialGradient>'
            '<radialGradient id="gC" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#9a9a9a"/><stop offset=".5" stop-color="#3c3c3c"/><stop offset="1" stop-color="#111"/></radialGradient>'
            '<linearGradient id="gS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9a9a9a"/><stop offset=".5" stop-color="#e6e6e6"/><stop offset="1" stop-color="#6d6d6d"/></linearGradient>'
            f'<marker id="mr" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" refX="11" refY="7" orient="auto"><path d="M0,1 L13,7 L0,13 z" fill="{RED}"/></marker>'
            f'<marker id="mb" markerUnits="userSpaceOnUse" markerWidth="16" markerHeight="16" refX="12" refY="8" orient="auto"><path d="M0,1 L15,8 L0,15 z" fill="{BLUE}"/></marker>'
            '</defs>')
    items = []   # (depth, svg)
    def R(lab, central): return 32 if central else (19 if lab == 'H' else 26)
    for i, j in m.bd:
        p, q = pts[i], pts[j]
        dx, dy = X(q) - X(p), Y(q) - Y(p); L = math.hypot(dx, dy) or 1
        ang = math.degrees(math.atan2(dy, dx))
        svg = (f'<g transform="translate({X(p):.1f},{Y(p):.1f}) rotate({ang:.1f})">'
               f'<rect x="0" y="-5.5" width="{L:.1f}" height="11" fill="url(#gS)" stroke="#555" stroke-width=".8"/></g>')
        items.append((99, svg))
    for k, (lab, p3, central) in enumerate(m.at):
        p = pts[k]; r = R(lab, central)
        fs = 21 if len(lab) == 1 else 18
        if lab == 'H': fs = 16
        svg = (f'<circle cx="{X(p):.1f}" cy="{Y(p):.1f}" r="{r}" fill="url(#{"gC" if central else "gO"})" stroke="#222" stroke-width="1"/>'
               f'<text x="{X(p):.1f}" y="{Y(p) + fs * .36:.1f}" {F} font-size="{fs}" font-weight="bold" text-anchor="middle" fill="{"#fff" if central else "#111"}">{lab}</text>')
        items.append((p[2], svg))
    for (i, d, base, tip) in lps:
        dx, dy = X(tip) - X(base), Y(tip) - Y(base); Lp = math.hypot(dx, dy)
        ang = math.degrees(math.atan2(dy, dx)) if Lp > 1 else -90
        ux, uy = math.cos(math.radians(ang)), math.sin(math.radians(ang))
        rx, ry = max(Lp * .5, 30), 20
        st = 22 + rx * (0.25 + 0.75 * min(Lp / 110, 1))
        cx, cy = X(base) + ux * st, Y(base) + uy * st
        dot = (cx + ux * rx * .35, cy + uy * rx * .35)
        svg = (f'<ellipse cx="{cx:.1f}" cy="{cy:.1f}" rx="{rx:.1f}" ry="{ry}" transform="rotate({ang:.1f} {cx:.1f} {cy:.1f})" fill="#fff" fill-opacity=".93" stroke="#111" stroke-width="1.6"/>'
               f'<circle cx="{dot[0] - uy * 6:.1f}" cy="{dot[1] + ux * 6:.1f}" r="3.6" fill="#111"/><circle cx="{dot[0] + uy * 6:.1f}" cy="{dot[1] - ux * 6:.1f}" r="3.6" fill="#111"/>')
        items.append((P(add(m.at[i][1], d, .6))[2], svg))
    items.sort(key=lambda t: -t[0])   # far (large z) first
    body = ''.join(s for _, s in items)
    over = ''
    # angle arc between two ligands
    if angle:
        (i, j, lab) = angle
        c = [X(pts[m.bd[0][0]]), Y(pts[m.bd[0][0]])]
        ci = m.bd[0][0]
        a1 = math.atan2(Y(pts[i]) - c[1], X(pts[i]) - c[0]); a2 = math.atan2(Y(pts[j]) - c[1], X(pts[j]) - c[0])
        da = (a2 - a1 + math.pi) % (2 * math.pi) - math.pi
        r = 46
        n = 24; path = 'M' + ' L'.join(f'{c[0] + r * math.cos(a1 + da * t / n):.1f},{c[1] + r * math.sin(a1 + da * t / n):.1f}' for t in range(n + 1))
        mid = a1 + da / 2
        over += f'<path d="{path}" fill="none" stroke="{RED}" stroke-width="3"/>'
        over += f'<text x="{c[0] + (r + 30) * math.cos(mid):.1f}" y="{c[1] + (r + 30) * math.sin(mid) + 7:.1f}" {F} font-size="20" font-weight="bold" text-anchor="middle" fill="{RED}">{lab.replace("<","&lt;")}</text>'
    # dipole arrows (┼→ toward the more electronegative atom), offset beside the bond
    for lo, hi in m.dip:
        p, q = [X(pts[lo]), Y(pts[lo])], [X(pts[hi]), Y(pts[hi])]
        dx, dy = q[0] - p[0], q[1] - p[1]; L = math.hypot(dx, dy) or 1; ux, uy = dx / L, dy / L; nx, ny = -uy, ux
        off = 20; s1 = (p[0] + ux * L * .25 + nx * off, p[1] + uy * L * .25 + ny * off); s2 = (p[0] + ux * L * .72 + nx * off, p[1] + uy * L * .72 + ny * off)
        over += f'<line x1="{s1[0]:.1f}" y1="{s1[1]:.1f}" x2="{s2[0]:.1f}" y2="{s2[1]:.1f}" stroke="{RED}" stroke-width="2.6" marker-end="url(#mr)"/>'
        tx, ty = s1[0] + ux * 7, s1[1] + uy * 7
        over += f'<line x1="{tx - nx * 6:.1f}" y1="{ty - ny * 6:.1f}" x2="{tx + nx * 6:.1f}" y2="{ty + ny * 6:.1f}" stroke="{RED}" stroke-width="2.6"/>'
    for lab, k in m.delta:
        p = [X(pts[k]), Y(pts[k])]
        if m.at[k][2]: q = (p[0] + 34, p[1] - 30)
        else:
            c0 = [X(pts[0]), Y(pts[0])]; v = norm([p[0] - c0[0], p[1] - c0[1], 0.0001]); q = (p[0] + v[0] * 38, p[1] + v[1] * 38 + 6)
        over += f'<text x="{q[0]:.1f}" y="{q[1]:.1f}" {F} font-size="17" font-weight="bold" text-anchor="middle" fill="{RED}">{lab}</text>'
    if m.net:
        c0 = [X(pts[0]), Y(pts[0])]; v = P(m.net); v = norm([v[0], v[1], 0.0001])
        a = (c0[0] - v[0] * 20, c0[1] - v[1] * 20); b = (c0[0] + v[0] * 105, c0[1] + v[1] * 105)
        over += f'<line x1="{a[0]:.1f}" y1="{a[1]:.1f}" x2="{b[0]:.1f}" y2="{b[1]:.1f}" stroke="{BLUE}" stroke-width="4" marker-end="url(#mb)"/>'
        over += f'<text x="{b[0] + 14:.1f}" y="{b[1] + 4:.1f}" {F} font-size="17" font-weight="bold" fill="{BLUE}">net</text>'
    svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {Wd:.0f} {Hd:.0f}" width="{Wd:.0f}" height="{Hd:.0f}"><rect width="100%" height="100%" fill="#fff"/>{defs}{body}{over}</svg>'
    open(OUT + name, 'w').write(svg)

def mk(name, center, ligs, geo, nlp=0, angle=None, pol=False, net=None, az=-28, el=18, slots=None, poln=None):
    m = star(center, ligs, geo, nlp, slots)
    if pol: polarity(m, net)
    ang = None
    if angle: ang = (angle[0], angle[1], angle[2])
    render(m, name, az, el, angle=ang)
    return m

