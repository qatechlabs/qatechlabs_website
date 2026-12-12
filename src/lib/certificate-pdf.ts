/**
 * The course completion certificate as a PDF (A4 landscape, one page). Design 7, "Fine lines", chosen by the
 * owner on 12 Dec 2026: white page, fine green-to-violet wave lines top and bottom, everything centred.
 * Pure: takes the certificate and returns bytes. Pass the brand fonts in `fonts`; without them it falls back
 * to the PDF's built-in Helvetica. Pass a PNG or JPG in `signature` to print the trainer's signature.
 */
import { PDFDocument, PDFString, StandardFonts, rgb, type PDFFont, type RGB } from 'pdf-lib';
import fontkit from '@pdf-lib/fontkit';
// @ts-ignore qrcode ships no types
import QRCode from 'qrcode';
import type { Certificate } from './certificate-token';

export type CertFonts = { display?: Uint8Array; regular?: Uint8Array; bold?: Uint8Array };
export type CertOptions = { id: string; url: string; fonts?: CertFonts; signature?: Uint8Array };

const hex = (h: string) => rgb(parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255);
const mix = (a: RGB, b: RGB, t: number) => rgb(a.red + (b.red - a.red) * t, a.green + (b.green - a.green) * t, a.blue + (b.blue - a.blue) * t);
const longDate = (iso: string) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const latin = (s: string) => s.replace(/[^\x20-\x7E\xA0-\xFF]/g, '?');

export async function certificatePdf(cert: Certificate, o: CertOptions): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  doc.registerFontkit(fontkit);
  doc.setTitle(`${cert.n}, certificate of completion, ${cert.t}`);
  doc.setAuthor('QA Tech Labs');
  doc.setSubject(`Certificate ${o.id}. Check it at ${o.url}`);
  const PW = 842, PH = 595, CX = PW / 2;
  const page = doc.addPage([PW, PH]);
  const helv = await doc.embedFont(StandardFonts.Helvetica), helvB = await doc.embedFont(StandardFonts.HelveticaBold);
  const emb = async (b: Uint8Array | undefined, fb: PDFFont) => { if (!b) return fb; try { return await doc.embedFont(b, { subset: true }); } catch { return fb; } };
  const f = o.fonts ?? {}, reg = await emb(f.regular, helv), bold = await emb(f.bold, helvB), disp = await emb(f.display, helvB);

  const ink = hex('#0b0b0b'), mute = hex('#55585a'), green = hex('#1d8565'), violet = hex('#7157d3'), deep = hex('#43299c');
  const width = (s: string, size: number, font: PDFFont) => font.widthOfTextAtSize(latin(s), size);
  const text = (s: string, x: number, top: number, size: number, font: PDFFont = reg, color: RGB = ink) => page.drawText(latin(s), { x, y: PH - top - size * 0.8, size, font, color });
  const centre = (s: string, top: number, size: number, font: PDFFont = reg, color: RGB = ink) => text(s, CX - width(s, size, font) / 2, top, size, font, color);

  // ---- Fine wave lines, top and bottom. 26 lines each, coloured green to violet across the page.
  const band = (flip: boolean, from: RGB, to: RGB) => {
    const CH = 12, step = PW / CH;
    for (let i = 0; i < 26; i++) {
      const yAt = (x: number) => { const px = x / 0.75; const y = (60 + Math.sin(px / 70 + i * 0.24) * (10 + i * 1.5) + Math.sin(px / 23 + i) * 3) * 0.78; return flip ? PH - y : y; };
      for (let c = 0; c < CH; c++) {
        let d = '';
        for (let x = c * step; x <= (c + 1) * step + 0.01; x += 5) d += `${d ? 'L' : 'M'}${x.toFixed(1)} ${yAt(x).toFixed(1)}`;
        page.drawSvgPath(d, { x: 0, y: PH, borderColor: mix(from, to, (c + 0.5) / CH), borderWidth: 0.5, borderOpacity: 0.25 + (i % 5) * 0.12 });
      }
    }
  };
  band(false, green, violet);
  band(true, violet, green);

  // ---- Logo: the ribbon mark, then "Tech" heavy and "Labs" light
  const s = 0.0425, ls = 30, markW = 1040 * s, logoW = markW + 2 + width('Tech', ls, bold) + width('Labs', ls, reg), lx = CX - logoW / 2, lt = 108;
  ([['M297 33a272 272 0 1 0 0 544a272 272 0 1 0 0-544ZM297 152a148 148 0 1 1 0 296a148 148 0 1 1 0-296Z', '#35c592'],
    ['M26 328C40 240 150 150 297 150C210 158 150 220 149 300C149 330 156 356 168 378C120 380 60 368 26 328Z', '#2da57b'],
    ['M360 566C450 590 520 566 548 520C570 484 590 452 606 428L556 420C500 500 440 540 360 566Z', '#1f5a64'],
    ['M700 216C726 128 802 122 844 196L1012 552C1016 560 1012 564 1004 564L892 566C866 566 852 552 842 532L700 240Z', '#5137ad'],
    ['M438 424L628 96C650 54 680 38 708 38C742 38 768 56 786 92L884 288C856 214 812 152 764 150C738 150 718 176 704 208L578 444Z', '#59a1b9'],
    ['M286 350C340 380 410 398 470 388C500 382 530 374 560 362C640 330 720 322 800 336C870 350 920 384 950 432C920 430 860 436 800 440C792 434 786 432 776 432L604 432C576 476 552 516 528 540C500 562 458 562 424 550C366 514 312 440 286 350Z', '#8a6ff0'],
  ] as [string, string][]).forEach(([d, c]) => page.drawSvgPath(d, { x: lx, y: PH - lt, scale: s, color: hex(c) }));
  text('Tech', lx + markW + 2, lt + 3, ls, bold);
  text('Labs', lx + markW + 2 + width('Tech', ls, bold), lt + 3, ls, reg);

  // ---- What it is, who it is for, what they did
  centre('Certificate of completion', 158, 19.5, disp, deep);
  let ns = 54; while (ns > 26 && width(cert.n, ns, disp) > 660) ns -= 1;
  centre(cert.n, 200 + (54 - ns) * 0.5, ns, disp);
  centre('has completed the live course', 274, 13.5, reg);
  let cs = 16; while (cs > 10 && width(cert.t, cs, bold) > 680) cs -= 0.5;
  centre(cert.t, 297, cs, bold);
  centre(`${cert.h} hours across ${cert.s} live sessions, completed on ${longDate(cert.d)}.`, 324, 13.5, reg);

  // ---- Signature, bottom left
  const sx = 60, st = 458;
  if (o.signature) {
    try {
      const img = o.signature[0] === 0x89 ? await doc.embedPng(o.signature) : await doc.embedJpg(o.signature);
      const h = 40, w = Math.min(170, (img.width / img.height) * h);
      page.drawImage(img, { x: sx, y: PH - st + 2, width: w, height: h });
    } catch { /* a bad image must not stop the certificate */ }
  }
  page.drawRectangle({ x: sx, y: PH - st, width: 188, height: 0.75, color: mute });
  text('Karthik Kodati', sx, st + 7, 11.5, bold);
  text('Founder and lead trainer, QA Tech Labs', sx, st + 23, 9.5, reg, mute);

  // ---- QR code and ID, bottom right. The QR opens the verify page for this exact certificate.
  const qr = QRCode.create(o.url, { errorCorrectionLevel: 'M' }).modules as { size: number; get(r: number, c: number): number };
  const QS = 96, cell = QS / qr.size, idW = Math.max(width(o.id, 12, bold), width('Scan or open the link to check it', 9.5, reg)), qx = PW - 60 - idW - 12 - QS, qt = 384;
  for (let r = 0; r < qr.size; r++) for (let c = 0; c < qr.size; c++) if (qr.get(r, c)) page.drawRectangle({ x: qx + c * cell, y: PH - qt - (r + 1) * cell, width: cell + 0.05, height: cell + 0.05, color: ink });
  const tx = qx + QS + 12;
  text('Certificate ID', tx, qt + 26, 9.5, reg, mute);
  text(o.id, tx, qt + 40, 12, bold);
  text('Scan or open the link to check it', tx, qt + 58, 9.5, reg, mute);

  // The whole QR block is also a clickable link in the PDF.
  page.node.addAnnot(doc.context.register(doc.context.obj({ Type: 'Annot', Subtype: 'Link', Rect: [qx, PH - qt - QS, PW - 60, PH - qt], Border: [0, 0, 0], A: { Type: 'Action', S: 'URI', URI: PDFString.of(o.url) } })));
  return doc.save();
}
