# Formula -> Lewis structure, VSEPR shape, polarity and intermolecular forces, using Mr. McLauchlan's class rules:
#   ΔEN 0.0–0.3 nonpolar, 0.4–1.7 polar, 1.8+ ionic (C–H = 0.4 counts as polar)
#   symmetric with no lone pairs on the central atom (or the symmetric lone-pair shapes) -> nonpolar
#   hydrogen bonding only when H is bonded to N, O or F; every molecule has London dispersion
# Handles diatomics and molecules with ONE central atom (CH4, NH3, H2S, SF4, CH2Cl2, HCN, CO2, XeF4 ...).
# Anything bigger (amino acids, resonance, chains) goes in problems.json as a "custom" problem.
import re, math

VE = {'H': 1, 'B': 3, 'C': 4, 'Si': 4, 'N': 5, 'P': 5, 'As': 5, 'O': 6, 'S': 6, 'Se': 6, 'Te': 6,
      'F': 7, 'Cl': 7, 'Br': 7, 'I': 7, 'Xe': 8, 'Kr': 8, 'Be': 2}
EN = {'H': 2.1, 'B': 2.0, 'C': 2.5, 'Si': 1.8, 'N': 3.0, 'P': 2.1, 'As': 2.0, 'O': 3.5, 'S': 2.5, 'Se': 2.4,
      'Te': 2.1, 'F': 4.0, 'Cl': 3.0, 'Br': 2.8, 'I': 2.5, 'Xe': 2.6, 'Kr': 3.0, 'Be': 1.5}
SUB = str.maketrans('0123456789', '₀₁₂₃₄₅₆₇₈₉')
SHAPE = {(2, 0): 'linear', (3, 0): 'trigonal planar', (3, 1): 'bent', (4, 0): 'tetrahedral', (4, 1): 'trigonal pyramidal',
         (4, 2): 'bent', (5, 0): 'trigonal bipyramidal', (5, 1): 'seesaw', (5, 2): 'T-shaped', (5, 3): 'linear',
         (6, 0): 'octahedral', (6, 1): 'square pyramidal', (6, 2): 'square planar'}
ANGLE = {(2, 0): '180°', (3, 0): '120°', (3, 1): '<120°', (4, 0): '109.5°', (4, 1): '107°', (4, 2): '104.5°',
         (5, 0): '90° and 120°', (5, 1): '<90° and <120°', (5, 2): '<90°', (5, 3): '180°', (6, 0): '90°', (6, 1): '<90°', (6, 2): '90°'}
GEO = {2: 'lin', 3: 'tri', 4: 'tet', 5: 'tbp', 6: 'oct'}
SYMMETRIC_LP = {(5, 3), (6, 2)}      # shapes whose lone pairs cancel (linear XeF2, square planar XeF4)

def pretty(f): return f.translate(SUB)

def parse(formula):
    out = []
    for el, n in re.findall(r'([A-Z][a-z]?)(\d*)', formula):
        out += [el] * (int(n) if n else 1)
    return out

class Molecule:
    def __init__(self, formula):
        self.formula = formula; self.name = pretty(formula)
        atoms = parse(formula)
        self.ve = sum(VE[a] for a in atoms)
        if len(atoms) == 2:
            self.diatomic = True; self.center, self.ligs = atoms[0], [atoms[1]]
            a, b = atoms
            # bond order and lone pairs for diatomics (H–X, X–X, N2, O2, CO ...)
            if 'H' in atoms:
                other = b if a == 'H' else a; self.center, self.ligs = 'H', [other]; self.order = [1]; self.lig_lp = [3]; self.clp = 0
            else:
                order = max(1, (16 - self.ve) // 2)   # electrons short of two octets -> shared pairs
                self.order = [order]; rem = self.ve - 2 * order
                self.clp = rem // 4; self.lig_lp = [rem // 2 - self.clp]
        else:
            self.diatomic = False
            heavy = [a for a in atoms if a != 'H']
            if len(heavy) == 1: c = heavy[0]
            else:
                cands = [a for a in heavy if heavy.count(a) == 1] or heavy
                c = min(cands, key=lambda a: (EN[a], a))
            self.center = c; ligs = list(atoms); ligs.remove(c)
            ligs.sort(key=lambda a: (a == 'H', -EN[a]))   # heavy ligands first
            self.ligs = ligs; n = len(ligs)
            self.order = [1] * n
            rem = self.ve - 2 * n
            self.lig_lp = []
            for a in ligs:
                k = 0 if a == 'H' else min(3, rem // 2); self.lig_lp.append(k); rem -= 2 * k
            self.clp = max(0, rem // 2)
            # central atom short of an octet (C, N, O, S, P ...): turn terminal lone pairs into double/triple bonds
            def c_e(): return 2 * sum(self.order) + 2 * self.clp
            while c in ('C', 'N', 'O', 'S', 'Se', 'P', 'Si') and c_e() < 8:
                best = max((i for i in range(n) if self.lig_lp[i] > 0), key=lambda i: (EN[self.ligs[i]] < 3.9, self.lig_lp[i]), default=None)
                if best is None: break
                self.order[best] += 1; self.lig_lp[best] -= 1
        self.n = len(self.ligs)
        self.domains = self.n + self.clp
        self.shape = 'linear' if self.diatomic else SHAPE.get((self.domains, self.clp), '?')
        self.angle = '180°' if self.diatomic else ANGLE.get((self.domains, self.clp), '')
        # bonds and polarity
        self.bonds = []
        for x in sorted(set(self.ligs), key=self.ligs.index):
            d = round(abs(EN[self.center] - EN[x]), 1)
            kind = 'nonpolar' if d < 0.35 else ('polar' if d < 1.75 else 'ionic')
            neg = self.center if EN[self.center] > EN[x] else x
            self.bonds.append(dict(a=self.center, b=x, d=d, kind=kind, neg=neg,
                                   hi=max(EN[self.center], EN[x]), lo=min(EN[self.center], EN[x])))
        anypolar = any(b['kind'] != 'nonpolar' for b in self.bonds)
        same = len(set(self.ligs)) == 1
        if self.diatomic: sym = False if anypolar else True
        else: sym = same and (self.clp == 0 or (self.domains, self.clp) in SYMMETRIC_LP)
        self.polar = anypolar and not sym
        self.why_polar = ('no polar bonds' if not anypolar else
                          'symmetric: the pulls cancel' if sym else
                          'lone pairs make it lopsided' if self.clp else
                          'different outer atoms pull by different amounts' if not self.diatomic else 'one polar bond, nothing to cancel it')
        hon = (self.center in ('N', 'O', 'F') and 'H' in self.ligs) or (self.diatomic and set(self.ligs + [self.center]) == {'H', 'F'})
        self.forces = [1, 1 if self.polar else 0, 1 if hon else 0]
        self.strongest = ['London dispersion', 'dipole–dipole', 'hydrogen bond'][max(i for i, v in enumerate(self.forces) if v)]

    # ---- words ----
    def lewis_words(self):
        if self.diatomic:
            a, b = self.center, self.ligs[0]; o = ['single', 'double', 'triple'][self.order[0] - 1]
            k = self.lig_lp[0]; who = b if a == 'H' else 'each atom'
            lp = f'{who[0].upper() + who[1:]} keeps {k} lone pair{"s" if k != 1 else ""}' if k else ''
            return f'{a} and {b} share a {o} bond{(". " + lp) if lp else ""}. ({self.ve} valence electrons)'
        parts = []
        for x in sorted(set(self.ligs), key=self.ligs.index):
            idx = [i for i, l in enumerate(self.ligs) if l == x]
            for o in sorted(set(self.order[i] for i in idx)):
                k = sum(1 for i in idx if self.order[i] == o)
                parts.append(f'{k} {["single", "double", "triple"][o - 1]} bond{"s" if k > 1 else ""} to {x}')
        lp = f'<b>{self.clp} lone pair{"s" if self.clp != 1 else ""} on {self.center}</b>' if self.clp else '<b>no lone pairs</b>'
        return f'{self.center} in the middle, {", ".join(parts)}, {lp}. ({self.ve} valence electrons)'

    def en_words(self):
        out = []
        for b in self.bonds:
            s = f'<span class=math>ΔEN = {b["hi"]:.1f} − {b["lo"]:.1f} = {b["d"]:.1f}</span> → {b["kind"]} {b["a"]}–{b["b"]} bond'
            if b['kind'] != 'nonpolar':
                other = b['b'] if b['neg'] == b['a'] else b['a']
                s += f'. <span class=red>{b["neg"]} is δ−, {other} is δ+</span>'
            if b['kind'] == 'polar' and b['d'] == 0.4: s += ' (0.4 counts as polar in our class)'
            out.append(s + '.')
        return out

    def polar_words(self):
        n = self.name
        if self.diatomic:
            if not self.polar: return f'Its one bond is nonpolar, so <b>{n} is nonpolar</b>.'
            return f'Only one bond, so nothing can cancel it. <b>{n} is polar</b>: it has a δ+ end and a δ− end.'
        shp = f'<b>{self.shape}</b> ({self.angle})'
        if not any(b['kind'] != 'nonpolar' for b in self.bonds):
            return f'Shape: {shp}. There are no polar bonds, so <b>{n} is nonpolar</b>.'
        if not self.polar:
            extra = ' The lone pairs sit opposite each other and cancel too.' if self.clp else ''
            return f'Shape: {shp}. The identical bonds point evenly around {self.center}, so the pulls cancel (no net arrow).{extra} <b>{n} is nonpolar</b>.'
        if self.clp:
            return f'Shape: {shp}. The lone pair{"s" if self.clp > 1 else ""} on {self.center} make{"" if self.clp > 1 else "s"} the molecule lopsided, so the pulls add up (blue arrow). <b>{n} is polar</b>.'
        return f'Shape: {shp}. The different outer atoms pull by different amounts, so the pulls don\'t cancel (blue arrow). <b>{n} is polar</b>.'

    def force_words(self):
        n = self.name
        if self.forces[2]:
            return [f'The δ+ H on {self.center if not self.diatomic else "F"} of one {n} is attracted to a lone pair on {self.center if not self.diatomic else "F"} of the next: <b>hydrogen bond</b> (H bonded to N, O or F).',
                    'Dipole–dipole and London are there too. Strongest force: hydrogen bond.']
        if self.forces[1]:
            hn = ' No hydrogen bond: ' + ('there is no H.' if 'H' not in self.ligs + [self.center] else f'the H is on {self.center if self.center != "H" else self.ligs[0]}, not N, O or F.')
            return [f'The δ+ end of one {n} is attracted to the δ− end of the next: <b>dipole–dipole</b>.' + hn,
                    'London is there too. Strongest force: dipole–dipole.']
        return [f'No δ+ or δ− ends, so no dipole–dipole' + ('.' if 'H' not in self.ligs else ', and the H is on ' + self.center + ', so no hydrogen bond.'),
                'Only <b>London dispersion</b>: electrons shift for an instant and attract the next molecule.']

    def why_short(self):
        """two-line explanation for a try-one answer"""
        b = '; '.join(f'{x["a"]}–{x["b"]}: {x["hi"]:.1f} − {x["lo"]:.1f} = {x["d"]:.1f} → {x["kind"]}' for x in self.bonds)
        pol = f'{self.name} is {self.shape} — {self.why_polar}, so it is <b>{"polar" if self.polar else "nonpolar"}</b>.' if not self.diatomic else f'{self.name} has one {"polar" if self.polar else "nonpolar"} bond, so it is <b>{"polar" if self.polar else "nonpolar"}</b>.'
        f = ['London dispersion', 'dipole–dipole', 'hydrogen bond']
        acts = ' + '.join(f[i] for i, v in enumerate(self.forces) if v)
        return f'{b}. {pol} Forces: <b>{acts}</b> (strongest: {self.strongest}).'
