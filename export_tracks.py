"""Open finished Blender scene, set active camera and named empties. Run with
blender -b house.blend --python tools/export_tracks.py. Copy tracks.json to hero/media/."""
import bpy, json
from bpy_extras.object_utils import world_to_camera_view
from pathlib import Path
scene=bpy.context.scene; camera=scene.camera
if not camera: raise RuntimeError('Set active camera first')
ids=['parquet','sofa','lighting','kitchen','wall']
anchors={i:bpy.data.objects.get('HOTSPOT_'+i) for i in ids}
missing=[i for i,o in anchors.items() if o is None]
if missing: raise RuntimeError('Create empties: '+', '.join('HOTSPOT_'+i for i in missing))
frames=[]; old=scene.frame_current
for f in range(scene.frame_start,scene.frame_end+1):
    scene.frame_set(f); deps=bpy.context.evaluated_depsgraph_get(); cam=camera.evaluated_get(deps); row={}
    for key,anchor in anchors.items():
        pos=anchor.evaluated_get(deps).matrix_world.translation; uv=world_to_camera_view(scene,cam,pos)
        if uv.z<=0 or not(0<=uv.x<=1 and 0<=uv.y<=1): continue
        origin=cam.matrix_world.translation; direction=pos-origin
        # Suppress pins behind solids; glass and near-surface markers need manual QA.
        hit,loc,*_=scene.ray_cast(deps,origin,direction.normalized(),distance=max(0.001,direction.length-.03))
        if not hit: row[key]=[round(uv.x,5),round(1-uv.y,5)]
    frames.append(row)
scene.frame_set(old)
out=Path(bpy.path.abspath('//tracks.json'));out.write_text(json.dumps({'frames':frames},separators=(',',':')),encoding='utf8');print('Saved',out,len(frames))
