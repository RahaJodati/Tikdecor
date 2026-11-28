// All media paths are relative to hero/. Replace the preview with actual rendered assets.
export const config={
  // Enable only when all frames are exported; no synthetic frame animation is claimed.
  mode:'preview', // 'film' after adding sequences
  frames:240, fps:30, scrollScreens:3.5,
  // Two resolutions, identical composition, same camera, matching frame numbers.
  film:{day:{low:'media/day/low/',high:'media/day/high/'},night:{low:'media/night/low/',high:'media/night/high/'}},
  nightAvailable:false, ext:'webp', startFrame:1,
  poster:'media/living.webp', // replace with actual frame 0001, landscape or mobile variants
  weakPoster:'media/living.webp',
  // Preview stills are independent user-supplied reference photographs, NOT matching film frames.
  chapters:[{t:0,title:'معماری، فراتر از فضا.',copy:'طراحی و اجرای فضاهایی که به شیوه زندگی شما معنا می‌بخشند.',photo:'media/living.webp'},{t:.34,title:'به خانه نزدیک‌تر شوید.',copy:'از اولین نگاه تا آخرین جزئیات.',photo:'media/entry.webp'},{t:.68,title:'زیبایی در جزئیات است.',copy:'متریال‌ها و عناصر فضا را از نزدیک کشف کنید.',photo:'media/living.webp'}],
  // Calibrate against the FINAL render. Coordinates normalized to the uncropped image.
  // Blender tool exports tracks.json. These example anchors apply to the preview photograph only.
  tracks:null, // 'media/tracks.json' for animated hotspots in film mode
  materials:[
    {id:'parquet',name:'پارکت و کف‌پوش',en:'PARQUET',finish:'طرح چوب، پرداخت پیشنهادی مات',copy:'رگه‌های طبیعی، خطوط کشیده و گرمای بصری چوب. نوع و مشخصات نهایی با تأیید تیم تیک‌دکور.',photo:'media/parquet.webp',xy:[.68,.81],availableFrom:.68,macro:null,glb:null},
    {id:'sofa',name:'مبلمان و چیدمان',en:'SOFT FURNISHINGS',finish:'بافت پارچه‌ای، رنگ خنثی',copy:'پیشنهاد چیدمان متناسب با مقیاس و نور فضا؛ عرضه مبلمان نیاز به تأیید دارد.',photo:'media/living.webp',xy:[.25,.28],availableFrom:.68,macro:null,glb:null},
    {id:'lighting',name:'نورپردازی',en:'LIGHTING',finish:'نور گرم و غیرمستقیم',copy:'نور لایه‌ای برای برجسته کردن بافت‌ها و ایجاد عمق.',photo:'media/living.webp',xy:[.77,.08],availableFrom:.68,macro:null,glb:null},
    {id:'kitchen',name:'آشپزخانه و کابینت',en:'KITCHEN',finish:'ترکیب چوب و سطوح مات',copy:'طراحی سفارشی با توجه به نیاز، ابعاد و متریال پروژه.',photo:'media/kitchen.webp',xy:[.79,.18],availableFrom:.68,macro:null,glb:null},
    {id:'wall',name:'پوشش دیوار',en:'WALL FINISHES',finish:'بافت و رنگ پیشنهادی',copy:'انتخاب پوشش دیوار بر اساس نور، سبک و کاربرد فضا.',photo:'media/wall.webp',xy:[.36,.12],availableFrom:.68,macro:null,glb:null}
  ]
  // macro example: {day:{low:'media/macro/parquet/day/low/',high:'media/macro/parquet/day/high/'}, night:{...}, frames:60, ext:'webp'}
  // glb example: 'media/models/parquet.glb' (compressed glTF, served with local decoders)
};
