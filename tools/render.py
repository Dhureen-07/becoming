# Bake the WebGL geometry for the non-WebGL poster with desktop OpenGL.
import moderngl as gl, numpy as np, re, sys
ctx=gl.create_standalone_context(backend='egl')
import os
S=int(os.environ.get("RENDER_SIZE",1600))
fb=ctx.simple_framebuffer((S,S),components=4)
fb.use()
ctx.enable(gl.DEPTH_TEST)
def render(x,y,z,finish):
    shared,vert,frag=re.findall(r'`([^`]+)`',open('dist/form.js').read())[:3]
    def shader(s):return '#version 330\n'+shared.replace('precision highp float;','')+s
    p=ctx.program(vertex_shader=shader(vert),fragment_shader=shader(frag))
    p['pose'].value=(x,y,z)
    p['finish'].value=finish
    a=np.arange(48)*np.pi/24
    r=1.54+.68*np.cos(3*a)
    u,v,w=r*np.cos(2*a),r*np.sin(2*a),.86*np.sin(3*a)
    def rot(a,b,t):return np.cos(t)*a-np.sin(t)*b,np.sin(t)*a+np.cos(t)*b
    v,w=rot(v,w,x);u,w=rot(u,w,y);u,v=rot(u,v,z)
    p['centers'].write(np.array([u,v,w]).T.astype('f').tobytes())
    n,m=480,112
    vbo=ctx.buffer(np.array([(i/n,j/m) for i in range(n+1) for j in range(m+1)],dtype='f'))
    i=np.arange(n*(m+1)).reshape(n,m+1)[:,:-1].flatten()
    ibo=ctx.buffer(np.stack([i,i+1,i+m+1,i+1,i+m+1,i+m+2],axis=1).astype('i'))
    va=ctx.vertex_array(p,[(vbo,'2f','st')],ibo)
    fb.clear(0,0,0,0)
    va.render()
    sys.stdout.buffer.write(fb.read(components=4))
render(*map(float,sys.argv[1:]))
