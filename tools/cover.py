# Use the same vector glyphs as the hero to produce the share-card overlay.
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
s='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">'
def line(font,settings,text,x,y,size,track):
 global s
 f=instantiateVariableFont(TTFont('dist/assets/'+font+'.woff2'),settings)
 scale=size/f['head'].unitsPerEm
 glyphs=f.getGlyphSet()
 for c in text:
  g=glyphs[f.getBestCmap()[ord(c)]]
  pen=SVGPathPen(glyphs)
  g.draw(pen)
  s+='<path fill="#fcf6ee" transform="translate(%s %s) scale(%s %s)" d="%s"/>'%(x,y,scale,-scale,pen.getCommands())
  x+=scale*g.width+track
 return x
def centered(font,settings,text,y,size,track):
 global s
 previous=s
 width=line(font,settings,text,0,y,size,track)-track
 s=previous
 line(font,settings,text,(1200-width)/2,y,size,track)
centered('archivo',{'wdth':98,'wght':745},'DHUREEN P',195,149,-9)
centered('manrope',{'wght':610},'APPLIED AI    /    SOFTWARE    /    ELECTRONICS',238,13,2)
centered('manrope',{'wght':700},'BECOMING',60,14,3)
open('/tmp/type.svg','w').write(s+'</svg>')
