# 2-D Lewis structure engine (red delta labels, dashed force lines). Used by build.py.
import math, os
OUT = './figs/'
F = 'font-family="Arial,Helvetica,sans-serif"'
INK = '#111'; RED = '#c00000'
ARR = '<defs><marker id="ah" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" refX="12" refY="7" orient="auto"><path d="M0,0 L14,7 L0,14 z" fill="#111"/></marker><marker id="ar" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" refX="12" refY="7" orient="auto"><path d="M0,0 L14,7 L0,14 z" fill="#c00000"/></marker></defs>'
def svg(w, h, body): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}"><rect width="{w}" height="{h}" fill="#fff"/>{ARR}{body}</svg>'
def save(n, s): open(OUT + n, 'w').write(s)
def t(x, y, s, sz=18, w='normal', a='middle', c=INK): return f'<text x="{x:.1f}" y="{y:.1f}" {F} font-size="{sz}" font-weight="{w}" text-anchor="{a}" fill="{c}">{s}</text>'
def ln(x1, y1, x2, y2, c=INK, w=3, dash='', mk=''):
    d = f' stroke-dasharray="{dash}"' if dash else ''
    m = f' marker-end="url(#{mk})"' if mk else ''
    return f'<line x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}" stroke="{c}" stroke-width="{w}"{d}{m}/>'

# ---------- Lewis engine ----------
class Mol:
    def __init__(s): s.atoms = {}; s.bonds = []; s.lps = {}; s.extra = ''
    def atom(s, k, x, y, lab): s.atoms[k] = [x, y, lab]; s.lps.setdefault(k, []); return k
    def bond(s, a, b, o=1): s.bonds.append((a, b, o))
    def lp(s, k, *angs): s.lps[k] += list(angs)
    def auto_lp(s, k, n, toward):
        """n lone pairs on terminal atom k, spread away from the bond pointing at angle `toward`"""
        out = toward + 180
        sets = {1: [0], 2: [-60, 60], 3: [-90, 0, 90]}
        s.lps[k] += [out + d for d in sets[n]]
    def render(s, pad=40, bracket=None):
        xs = [a[0] for a in s.atoms.values()]; ys = [a[1] for a in s.atoms.values()]
        x0, y0 = min(xs) - pad - 20, min(ys) - pad - 20
        W, H = max(xs) - x0 + pad + 20, max(ys) - y0 + pad + 20
        if bracket: W += 110; x0 -= 40
        b = ''
        def X(x): return x - x0
        def Y(y): return y - y0
        for a1, a2, o in s.bonds:
            (x1, y1, l1), (x2, y2, l2) = s.atoms[a1], s.atoms[a2]
            d = math.hypot(x2 - x1, y2 - y1); ux, uy = (x2 - x1) / d, (y2 - y1) / d; nx, ny = -uy, ux
            r1 = 18 + 6 * (len(l1) - 1); r2 = 18 + 6 * (len(l2) - 1)
            for of in {1: [0], 2: [-5, 5], 3: [-8, 0, 8]}[o]:
                b += ln(X(x1 + ux * r1 + nx * of), Y(y1 + uy * r1 + ny * of), X(x2 - ux * r2 + nx * of), Y(y2 - uy * r2 + ny * of))
        for k, (x, y, lab) in s.atoms.items():
            b += t(X(x), Y(y) + 10, lab, 30, 'bold')
            rr = 27 + 6 * (len(lab) - 1)
            for a in s.lps[k]:
                r = math.radians(a); cx, cy = X(x) + rr * math.cos(r), Y(y) - rr * math.sin(r)
                px, py = -math.sin(r) * 6, -math.cos(r) * 6
                b += f'<circle cx="{cx+px:.1f}" cy="{cy+py:.1f}" r="3.6" fill="{INK}"/><circle cx="{cx-px:.1f}" cy="{cy-py:.1f}" r="3.6" fill="{INK}"/>'
        if bracket:
            bx1, bx2 = 22, W - 60; by1, by2 = 14, H - 14
            b += f'<path d="M{bx1+14} {by1} H{bx1} V{by2} H{bx1+14}" fill="none" stroke="{INK}" stroke-width="3"/><path d="M{bx2-14} {by1} H{bx2} V{by2} H{bx2-14}" fill="none" stroke="{INK}" stroke-width="3"/>' + t(bx2 + 8, by1 + 22, bracket, 26, 'bold', 'start')
        return W, H, b + s.extra

