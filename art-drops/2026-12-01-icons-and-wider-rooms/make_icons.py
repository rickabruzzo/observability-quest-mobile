from PIL import Image
import math
P={'W':(0xDC,0xF0,0xFF),'g':(0x82,0x82,0x82),'o':(0x08,0x0C,0x14),'b':(0x02,0x78,0xCD),'p':(0x02,0x98,0xEC),'c':(0x01,0x48,0x7B),'k':(0x08,0x0C,0x14)}
ON={'W':(0xFF,0xB0,0x00),'g':(0xF9,0x6E,0x10)}
N=24
def blank(): return [['.']*N for _ in range(N)]
def finish(m, shade=True):
    # auto outline: any empty px 8-neighbour to filled
    out=[r[:] for r in m]
    for y in range(N):
        for x in range(N):
            if m[y][x]=='.':
                for dy in(-1,0,1):
                    for dx in(-1,0,1):
                        yy,xx=y+dy,x+dx
                        if 0<=yy<N and 0<=xx<N and m[yy][xx] not in '.':
                            out[y][x]='o'
    if shade:
        for y in range(N):
            for x in range(N):
                if out[y][x]=='W':
                    r=out[y][x+1] if x+1<N else 'o'; d=out[y+1][x] if y+1<N else 'o'
                    if r=='o' or d=='o': out[y][x]='g'
    return out
def ascii(rows):
    assert len(rows)==N,len(rows)
    for r in rows: assert len(r)==N,(len(r),r)
    return [list(r) for r in rows]
def img(m,pal):
    im=Image.new('RGBA',(N,N),(0,0,0,0))
    for y in range(N):
        for x in range(N):
            c=m[y][x]
            if c!='.': im.putpixel((x,y),pal.get(c,P[c])+(255,))
    return im
def eye():
    m=blank(); cx,cy=11.5,11.5; r,d=12.2,6.2
    for y in range(N):
        for x in range(N):
            px,py=x+.5-12,y+.5-12
            if math.hypot(px,py-d)<r and math.hypot(px,py+d)<r and abs(px)<10.6: m[y][x]='W'
    m=finish(m)
    for y in range(N):
        for x in range(N):
            dd=math.hypot(x+.5-12,y+.5-12)
            if dd<4.6: m[y][x]='b'
            if dd<2.4: m[y][x]='k'
    m[9][13]='W';m[9][14]='W';m[10][14]='W'
    for (x,y) in [(9,14),(10,15),(14,15)]: m[y][x]='p'
    return m
HAND=[
"........................",
"........WW..............",
".......WWWW.............",
".......WWWW.............",
".......WWWW.............",
".......WWWW.............",
".......WWWW.............",
".......WWWW.WW..........",
".......WWWWWWWW.WW......",
".......WWWWoWWWoWWW.W...",
"..WW...WWWWoWWWoWWWoWW..",
".WWWW..WWWWoWWWoWWWoWW..",
".WWWWW.WWWWWWWWWWWWWWW..",
"..WWWWWWWWWWWWWWWWWWWW..",
"...WWWWWWWWWWWWWWWWWWW..",
"....WWWWWWWWWWWWWWWWWW..",
".....WWWWWWWWWWWWWWWWW..",
"......WWWWWWWWWWWWWWWW..",
".......WWWWWWWWWWWWWW...",
"........WWWWWWWWWWWW....",
"........cccccccccccc....",
"........cccccccccccc....",
"........cccccccccccc....",
"........................"]
def hand(): return finish(ascii(HAND))
Q=[
"..kkkk..",
".kkkkkk.",
"kkk..kkk",
"kk....kk",
"......kk",
".....kkk",
"....kkk.",
"...kkk..",
"...kk...",
"........",
"...kk...",
"...kk..."]
def help_():
    m=blank()
    for y in range(N):
        for x in range(N):
            if math.hypot(x+.5-12,y+.5-12)<10.8: m[y][x]='W'
    m=finish(m)
    for j,row in enumerate(Q):
        for i,c in enumerate(row):
            if c=='k': m[6+j][8+i]='k'
    return m
SPK=[
"........................",
"........................",
"........................",
"..........W.............",
".........WW.............",
"........WWW.............",
".......WWWW.............",
"......WWWWW.............",
"..WWWWWWWWW.............",
"..WWWWWWWWW.............",
"..WWWWWWWWW.............",
"..WWWWWWWWW.............",
"..WWWWWWWWW.............",
"..WWWWWWWWW.............",
"..WWWWWWWWW.............",
"..WWWWWWWWW.............",
".......WWWW.............",
"........WWW.............",
".........WW.............",
"..........W.............",
"........................",
"........................",
"........................",
"........................"]
def speaker(waves):
    m=ascii(SPK)
    if waves:
        for y in range(N):
            for x in range(13,N-1):
                d=math.hypot(x+.5-9,y+.5-11.5); a=abs(math.atan2(y+.5-11.5,x+.5-9))
                if a<0.95 and (4.6<d<6.4 or 8.6<d<10.4 or 12.6<d<14.4) and x<=22: m[y][x]='W'
    return finish(m)
ic={'look':eye(),'use':hand(),'help':help_(),'sound_on':speaker(1),'sound_off':speaker(0)}
for k,m in ic.items():
    img(m,{}).save(f'ui/I_{k}.png')
for k in('look','use'): img(ic[k],ON).save(f'ui/I_{k}_on.png')
print('ok')
