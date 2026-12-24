"""Build indexed H.264 access units for portrait scrubbing, using ffmpeg."""
import json, subprocess, pathlib, tempfile
out=pathlib.Path('scrub')
out.mkdir(exist_ok=True)
u='mod(n*5/1423,1)'
m=f'({u}*{u}*(3-2*{u}))'
x=f'if(lt(n,285),48*(1-{m}),if(lt(n,570),52*{m},if(lt(n,854),52+20*{m},if(lt(n,1139),72-18*{m},54-4*{m}))))'
with tempfile.TemporaryDirectory() as tmp:
    src=tmp+'/film.h264'
    subprocess.run(['ffmpeg','-loglevel','error','-i','tbilisi-scrub.mp4','-an','-vf',f"crop=720:720:'560*({x})/100':0",'-c:v','libx264','-profile:v','high','-level:v','4.0','-crf','21','-preset','veryfast','-tune','zerolatency','-x264-params','keyint=5:min-keyint=5:scenecut=0:repeat-headers=1:bframes=0',src],check=True)
    packets=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_entries','packet=size,pos,flags','-of','json',src]))['packets']
    assert len(packets)==1423
    data=pathlib.Path(src).read_bytes()
    for i in range(0,len(packets),50):
        chunk=packets[i:i+50]
        assert all(('K' in p['flags'])==(j%5==0) for j,p in enumerate(chunk))
        sizes=[int(p['size']) for p in chunk]
        offset=int(chunk[0]['pos'])
        header=bytes([len(chunk)])+b''.join(n.to_bytes(4,'little') for n in sizes)
        (out/f'{i//50}.bin').write_bytes(header+data[offset:offset+sum(sizes)])
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',src,'-vf',r'select=not(mod(n\,10)),scale=240:240,tile=12x12','-frames:v','1',tmp+'/preview.png'],check=True)
    subprocess.run(['cwebp','-quiet','-q','79',tmp+'/preview.png','-o',str(out/'preview.webp')],check=True)
