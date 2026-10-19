"""Rendu du titre « SPORT POUR TOUS » en 3D métal sur noir laqué."""
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageChops

SORTIE = sys.argv[1]
TEXTE = "SPORT POUR TOUS"
W, H = 3200, 1800          # haute définition (16:9)
PROF = 40                  # profondeur de l'extrusion (px)
DIR = (0.45, 1.0)          # direction de l'extrusion (vers le bas, un peu à droite)


def police(taille):
    f = ImageFont.truetype("C:/Windows/Fonts/bahnschrift.ttf", taille)
    f.set_variation_by_name("Bold SemiCondensed")
    return f


def masque_texte():
    """Masque 'L' du texte, centré, un peu au-dessus du milieu."""
    taille = 420
    f = police(taille)
    # ajuste la taille pour occuper ~80% de la largeur
    while True:
        x0, y0, x1, y1 = f.getbbox(TEXTE)
        if x1 - x0 > W * 0.80:
            taille -= 8
            f = police(taille)
        else:
            break
    x0, y0, x1, y1 = f.getbbox(TEXTE)
    tw, th = x1 - x0, y1 - y0
    m = Image.new("L", (W, H), 0)
    d = ImageDraw.Draw(m)
    ox = (W - tw) // 2 - x0
    oy = int(H * 0.44) - th // 2 - y0
    d.text((ox, oy), TEXTE, font=f, fill=255)
    base = oy + y1  # ligne de base visuelle (bas des lettres)
    return m, base


def a(img):
    return np.asarray(img, dtype=np.float32) / 255.0


def decaler(m, dx, dy):
    return ImageChops.offset(m, int(round(dx)), int(round(dy)))


def gradient_vertical(stops, haut, bas):
    """Image RGB pleine largeur, dégradé vertical entre y=haut et y=bas."""
    ys = np.arange(H, dtype=np.float32)
    t = np.clip((ys - haut) / max(1, bas - haut), 0, 1)
    pos = np.array([s[0] for s in stops], dtype=np.float32)
    cols = np.array([s[1] for s in stops], dtype=np.float32)
    rgb = np.stack([np.interp(t, pos, cols[:, k]) for k in range(3)], axis=1)
    return np.repeat(rgb[:, None, :], W, axis=1)


def fond(base):
    """Noir laqué : léger halo en haut, sol brillant sous la ligne de base, vignette."""
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    # halo doux derrière le texte
    halo = np.exp(-(((xx - W * 0.5) / (W * 0.45)) ** 2 + ((yy - H * 0.30) / (H * 0.38)) ** 2))
    v = 3 + 38 * halo
    # sol : une bande de reflet très légère juste sous la ligne de base
    sol = np.exp(-((yy - (base + 40)) / 90.0) ** 2) * np.exp(-((xx - W * 0.5) / (W * 0.42)) ** 2)
    v += 30 * sol
    # vignette
    vig = 1 - 0.55 * (((xx - W / 2) / (W / 2)) ** 2 + ((yy - H / 2) / (H / 2)) ** 2)
    v *= np.clip(vig, 0.25, 1)
    rgb = np.stack([v, v, v * 1.06], axis=2)  # pointe de bleu froid
    # reflets de surface laquée : deux traînées diagonales très faibles
    for cx, larg, force in ((0.24, 0.06, 12), (0.70, 0.025, 9), (0.86, 0.012, 6)):
        diag = (xx - W * cx) - (yy - H * 0.5) * 0.55
        rgb += (force * np.exp(-(diag / (W * larg)) ** 2) * (yy > base + 20))[..., None]
    return np.clip(rgb, 0, 255)


def composer_texte(m, base, haut_txt):
    """Retourne (rgb, alpha) du texte 3D complet : extrusion + face + biseaux."""
    rgb = np.zeros((H, W, 3), np.float32)
    alpha = np.zeros((H, W), np.float32)

    # 1. Extrusion : couches du fond vers l'avant, de plus en plus claires
    for i in range(PROF, 0, -1):
        couche = a(decaler(m, DIR[0] * i, DIR[1] * i))
        t = 1 - i / PROF                         # 0 = arrière, 1 = juste sous la face
        c = np.array([8, 8, 10]) + (t ** 2.2) * np.array([62, 62, 70])
        # arête avant de l'extrusion : fin liseré métal brillant
        if i <= 2:
            c = np.array([150, 152, 160])
        elif i <= 5:
            c = c + 25
        rgb = rgb * (1 - couche[..., None]) + c * couche[..., None]
        alpha = np.maximum(alpha, couche)

    # 2. Face avant : chrome brossé (dégradé vertical contrasté)
    face = a(m)
    bas_txt = base
    chrome = gradient_vertical(
        [
            (0.00, (255, 255, 255)),
            (0.18, (226, 228, 234)),
            (0.44, (128, 130, 138)),
            (0.50, (46, 47, 52)),
            (0.56, (150, 152, 160)),
            (0.80, (238, 240, 244)),
            (1.00, (170, 172, 180)),
        ],
        haut_txt,
        bas_txt,
    )
    # reflet spéculaire diagonal sur la face
    yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
    diag = (xx - W * 0.38) + (yy - haut_txt) * 0.9
    spec = np.exp(-(diag / 90.0) ** 2) * 0.55 + np.exp(-((diag - 900) / 40.0) ** 2) * 0.35
    chrome = chrome + 255 * spec[..., None] * (1 - chrome / 255) * 0.9

    rgb = rgb * (1 - face[..., None]) + chrome * face[..., None]

    # 3. Biseaux "verre dépoli" : liseré clair en haut-gauche, sombre en bas-droite
    lum = a(ImageChops.subtract(m, decaler(m, 3, 3)).filter(ImageFilter.GaussianBlur(1.6)))
    omb = a(ImageChops.subtract(m, decaler(m, -3, -3)).filter(ImageFilter.GaussianBlur(1.6)))
    rgb = rgb + 255 * lum[..., None] * 0.85 * face[..., None]
    rgb = rgb * (1 - 0.55 * omb[..., None] * face[..., None])

    # halo de verre dépoli sur tout le contour de la face
    contour = a(ImageChops.subtract(m, m.filter(ImageFilter.MinFilter(7))).filter(ImageFilter.GaussianBlur(2.5)))
    rgb = rgb + 255 * 0.22 * contour[..., None]

    return np.clip(rgb, 0, 255), np.clip(alpha, 0, 1)


def main():
    m, base = masque_texte()
    bbox = m.getbbox()
    haut_txt = bbox[1]
    base_ext = base + int(DIR[1] * PROF)   # bas de l'extrusion = contact avec le sol

    bg = fond(base_ext)

    # Ombre portée douce : projetée vers l'arrière-bas, très floue
    ombre_large = a(decaler(m, 60, 95).filter(ImageFilter.GaussianBlur(70))) * 0.95
    # Ombre de contact serrée au pied des lettres
    pied = Image.new("L", (W, H), 0)
    pied.paste(m.crop((0, base - 30, W, base)), (int(DIR[0] * PROF), base_ext - 30))
    ombre_contact = a(pied.filter(ImageFilter.GaussianBlur(14))) * 0.9
    ombre = np.clip(ombre_large + ombre_contact, 0, 1)
    bg = bg * (1 - ombre[..., None])

    rgb, alpha = composer_texte(m, base, haut_txt)

    # Reflet sur le sol laqué : texte retourné sous la ligne de contact, qui s'efface
    txt_rgba = np.dstack([rgb, alpha * 255]).astype(np.uint8)
    txt_img = Image.fromarray(txt_rgba, "RGBA")
    zone = txt_img.crop((0, haut_txt, W, base_ext)).transpose(Image.FLIP_TOP_BOTTOM)
    zone = zone.filter(ImageFilter.GaussianBlur(2.5))
    z = np.asarray(zone, np.float32)
    hz = z.shape[0]
    fondu = np.clip(1 - np.arange(hz) / (hz * 0.70), 0, 1) ** 1.5 * 0.26
    z[..., 3] *= fondu[:, None]
    reflet = np.zeros((H, W, 4), np.float32)
    fin = min(H, base_ext + 6 + hz)
    reflet[base_ext + 6 : fin] = z[: fin - base_ext - 6]
    ra = reflet[..., 3:4] / 255
    bg = bg * (1 - ra) + reflet[..., :3] * ra

    # Texte par-dessus
    out = bg * (1 - alpha[..., None]) + rgb * alpha[..., None]

    # Grain très léger pour éviter les aplats numériques
    rng = np.random.default_rng(7)
    out = out + rng.normal(0, 1.4, out.shape[:2])[..., None]

    img = Image.fromarray(np.clip(out, 0, 255).astype(np.uint8), "RGB")
    img.save(SORTIE, optimize=True)
    print("ok", img.size, "base", base, "haut", haut_txt)


main()
