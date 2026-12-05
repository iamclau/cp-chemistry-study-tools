# Make the Google Slides requests that put an "Explain this" button on each practice slide.
#   python3 buttons.py problems.json <revisionId> [page_w_in page_h_in]  -> prints {"requests": [...], "writeControl": {...}}
# Send the output with the Google Slides connector's update_presentation (deck id = spec["slides"]["deck"]).
# The button: blue rounded rectangle 2.0 x 0.48 in, bottom-right corner, 14 pt bold white Arial, whole shape links to
#   https://iamclau.github.io/cp-chemistry-study-tools/<slug>/#<problem id>
# Google stores new shapes at a 3,000,000-EMU base size, so later resizes must use scale factors.
import json, sys
EMU = 914400; BLUE = {"red": 0.12156863, "green": 0.30588236, "blue": 0.61960787}
spec = json.load(open(sys.argv[1])); rev = sys.argv[2]
pw, ph = (float(sys.argv[3]), float(sys.argv[4])) if len(sys.argv) > 4 else (13.333, 7.5)
base = f'https://iamclau.github.io/cp-chemistry-study-tools/{spec["slug"]}/#'
w, h = 2.0, 0.48; x, y = pw - w - 0.15, ph - h - 0.22
reqs = []
for slide, pid in spec['slides']['buttons'].items():
    oid = f'{slide}_ai'[:50]
    reqs += [
        {"createShape": {"objectId": oid, "shapeType": "ROUND_RECTANGLE", "elementProperties": {"pageObjectId": slide,
            "size": {"width": {"magnitude": w * EMU, "unit": "EMU"}, "height": {"magnitude": h * EMU, "unit": "EMU"}},
            "transform": {"scaleX": 1, "scaleY": 1, "translateX": x * EMU, "translateY": y * EMU, "unit": "EMU"}}}},
        {"insertText": {"objectId": oid, "text": "Explain this"}},
        {"updateTextStyle": {"objectId": oid, "textRange": {"type": "ALL"}, "style": {"bold": True, "fontFamily": "Arial",
            "fontSize": {"magnitude": 14, "unit": "PT"}, "foregroundColor": {"opaqueColor": {"rgbColor": {"red": 1, "green": 1, "blue": 1}}}},
            "fields": "bold,fontFamily,fontSize,foregroundColor"}},
        {"updateParagraphStyle": {"objectId": oid, "textRange": {"type": "ALL"}, "style": {"alignment": "CENTER"}, "fields": "alignment"}},
        {"updateShapeProperties": {"objectId": oid, "shapeProperties": {"shapeBackgroundFill": {"solidFill": {"color": {"rgbColor": BLUE}}},
            "outline": {"propertyState": "NOT_RENDERED"}, "contentAlignment": "MIDDLE", "link": {"url": base + pid}},
            "fields": "shapeBackgroundFill.solidFill.color,outline.propertyState,contentAlignment,link"}}]
print(json.dumps({"requests": reqs, "writeControl": {"requiredRevisionId": rev}}, ensure_ascii=False))
