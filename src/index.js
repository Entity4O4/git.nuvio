
const CATALOGS=[{type:"series",id:"favourite_anime",name:"Favourite Anime"},{type:"series",id:"favourite_cartoons",name:"Favourite Cartoons"}];
const ITEMS={
favourite_anime:[
{id:"naruto",name:"Naruto",p:"kitsu",q:"Naruto",a:["Naruto"]},
{id:"naruto_shippuden",name:"Naruto Shippuden",p:"kitsu",q:"Naruto Shippuden",a:["Naruto Shippuden"]},
{id:"dragon_ball",name:"Dragon Ball",p:"kitsu",q:"Dragon Ball",a:["Dragon Ball"]},
{id:"dragon_ball_z",name:"Dragon Ball Z",p:"kitsu",q:"Dragon Ball Z",a:["Dragon Ball Z"]},
{id:"dragon_ball_super",name:"Dragon Ball Super",p:"kitsu",q:"Dragon Ball Super",a:["Dragon Ball Super"]},
{id:"demon_slayer",name:"Demon Slayer",p:"kitsu",q:"Demon Slayer",a:["Demon Slayer","Kimetsu no Yaiba"]},
{id:"pokemon_original",name:"Pokémon: Original Series",p:"kitsu",q:"Pokémon",a:["Pokémon","Pokemon","Pocket Monsters"],seasonInfo:"Seasons 1–5: Indigo League, Orange Islands, The Johto Journeys, Johto League Champions, and Master Quest."},
{id:"pokemon_advanced",name:"Pokémon: Advanced Generation",p:"kitsu",q:"Pokémon Advanced Generation",a:["Pokémon Advanced Generation","Pokemon Advanced Generation","Pocket Monsters Advanced Generation"],seasonInfo:"Seasons 6–9: Advanced, Advanced Challenge, Advanced Battle, and Battle Frontier."},
{id:"pokemon_diamond_pearl",name:"Pokémon: Diamond & Pearl",p:"kitsu",q:"Pokémon Diamond & Pearl",a:["Pokémon Diamond & Pearl","Pokemon Diamond and Pearl","Pocket Monsters Diamond & Pearl"],seasonInfo:"Seasons 10–13: Diamond and Pearl, Battle Dimension, Galactic Battles, and Sinnoh League Victors."},
{id:"pokemon_black_white",name:"Pokémon: Black & White",p:"kitsu",q:"Pokémon Black & White",a:["Pokémon Black & White","Pokemon Black and White","Pocket Monsters Best Wishes"],seasonInfo:"Seasons 14–16: Black & White, Rival Destinies, and Adventures in Unova."},
{id:"pokemon_xy",name:"Pokémon: XY",p:"kitsu",q:"Pokémon the Series XY",a:["Pokémon the Series: XY","Pokémon XY","Pocket Monsters XY"],seasonInfo:"Seasons 17–19: XY, Kalos Quest, and XYZ."},
{id:"pokemon_sun_moon",name:"Pokémon: Sun & Moon",p:"kitsu",q:"Pokémon Sun & Moon",a:["Pokémon the Series: Sun & Moon","Pokémon Sun & Moon","Pocket Monsters Sun & Moon"],seasonInfo:"Seasons 20–22: Sun & Moon, Ultra Adventures, and Ultra Legends."},
{id:"pokemon_journeys",name:"Pokémon Journeys",p:"kitsu",q:"Pokémon Journeys",a:["Pokémon Journeys: The Series","Pokémon Master Journeys","Pokémon Ultimate Journeys"],seasonInfo:"Seasons 23–25: Journeys, Master Journeys, and Ultimate Journeys."},
{id:"pokemon_horizons",name:"Pokémon Horizons",p:"kitsu",q:"Pokémon Horizons",a:["Pokémon Horizons: The Series","Pokémon Horizons","Pocket Monsters (2023)"],seasonInfo:"Pokémon Horizons and its subsequent seasons."}
],
favourite_cartoons:[
{id:"sonic_boom",name:"Sonic Boom",p:"tvmaze",q:"Sonic Boom",a:["Sonic Boom"]},
{id:"sonic_x",name:"Sonic X",p:"tvmaze",q:"Sonic X",a:["Sonic X"]},
{id:"sonic_prime",name:"Sonic Prime",p:"tvmaze",q:"Sonic Prime",a:["Sonic Prime"]},
{id:"sonic_mania_adventures",name:"Sonic Mania Adventures",p:"tvmaze",q:"Sonic Mania Adventures",a:["Sonic Mania Adventures"]},
{id:"ninjago",name:"Ninjago",p:"tvmaze",tvmazeId:18374,artwork:"https://i.pinimg.com/736x/a3/af/d3/a3afd39fdbe66567ccd61ebc9c2d5267.jpg",q:"Ninjago",a:["Ninjago","Ninjago: Masters of Spinjitzu","LEGO Ninjago: Masters of Spinjitzu","LEGO Ninjago"]},
{id:"transformers_prime",name:"Transformers Prime",p:"tvmaze",q:"Transformers Prime",a:["Transformers Prime"]},
{id:"trollhunters",name:"Trollhunters",p:"tvmaze",tvmazeId:21892,artwork:"https://image.tmdb.org/t/p/original/2mBuCA2LqTN4VKQ4aYEc39tICfT.jpg",q:"Trollhunters",a:["Trollhunters","Trollhunters: Tales of Arcadia","Dreamworks Trollhunters"]},
{id:"3below",name:"3Below",p:"tvmaze",q:"3Below",a:["3Below","3Below: Tales of Arcadia"]},
{id:"wizards_tales_of_arcadia",name:"Wizards: Tales of Arcadia",p:"tvmaze",q:"Wizards: Tales of Arcadia",a:["Wizards: Tales of Arcadia","Wizards"]}
]};
const ALL=Object.entries(ITEMS).flatMap(([catalogId,items])=>items.map(x=>({...x,catalogId,publicId:"gitnuvio:"+catalogId+":"+x.id})));
const MANIFEST={id:"com.entity404.gitnuvio",version:"0.3.2",name:"Git Nuvio",description:"Curated anime and cartoon metadata.",types:["series"],resources:["catalog","meta"],catalogs:CATALOGS};
const CORS={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"GET, HEAD, OPTIONS","Access-Control-Allow-Headers":"Content-Type"};
const norm=s=>(s||"").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]/g,"");
function json(data,status=200,cache="no-store",head=false){return new Response(head?null:JSON.stringify(data),{status,headers:{...CORS,"Content-Type":"application/json; charset=utf-8","Cache-Control":cache}});}
function clean(s){return(s||"").replace(/<[^>]*>/g," ").replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/&#39;/g,"'").replace(/&quot;/g,'"').replace(/\s+/g," ").trim();}
async function getJson(url,headers={}){const key=new Request(url);const hit=await caches.default.match(key);if(hit)return hit.json();const r=await fetch(url,{headers});if(!r.ok)throw Error("Provider "+r.status);const data=await r.json();await caches.default.put(key,new Response(JSON.stringify(data),{headers:{"Content-Type":"application/json","Cache-Control":"public, max-age=21600"}}));return data;}
async function metaFor(item){
try{
 if(item.p==="kitsu"){
  const u="https://kitsu.io/api/edge/anime?filter%5Btext%5D="+encodeURIComponent(item.q)+"&page%5Blimit%5D=20";
  const b=await getJson(u,{Accept:"application/vnd.api+json"});
  const names=new Set([item.name,...(item.a||[])].map(norm));
  const found=(b.data||[]).find(x=>[x.attributes?.canonicalTitle,...Object.values(x.attributes?.titles||{})].filter(Boolean).some(t=>names.has(norm(t))));
  if(found){const a=found.attributes||{},p=a.posterImage||{},c=a.coverImage||{};return{id:item.publicId,type:"series",name:item.name,poster:p.original||p.large||p.medium,background:c.original||c.large,description:[a.synopsis,item.seasonInfo].filter(Boolean).join("\n\n"),releaseInfo:a.startDate?.slice(0,4),runtime:a.episodeLength,links:a.slug?[{name:"Kitsu",category:"source",url:"https://kitsu.io/anime/"+a.slug}]:[]};}
 }else{
  let s;if(item.tvmazeId){s=await getJson("https://api.tvmaze.com/shows/"+item.tvmazeId);}else{const b=await getJson("https://api.tvmaze.com/search/shows?q="+encodeURIComponent(item.q));const names=new Set([item.name,...(item.a||[])].map(norm));const found=(b||[]).find(x=>names.has(norm(x.show?.name)));s=found?.show;}
  if(s){return{id:item.publicId,type:"series",name:item.name,poster:item.artwork||s.image?.original||s.image?.medium,posterShape:"poster",background:item.artwork||s.image?.original||s.image?.medium,description:[clean(s.summary),"TVmaze data used under CC BY-SA. Source: TVmaze."].filter(Boolean).join("\n\n"),releaseInfo:s.premiered?.slice(0,4),genres:s.genres||[],runtime:s.averageRuntime||s.runtime,links:s.url?[{name:"TVmaze",category:"source",url:s.url}]:[]};}
 }
}catch(e){}
return{id:item.publicId,type:"series",name:item.name,poster:item.artwork,posterShape:"poster",background:item.artwork,description:item.seasonInfo||"Metadata is temporarily unavailable from the selected provider."};
}
export default{async fetch(request){
const url=new URL(request.url),method=request.method;
if(method==="OPTIONS")return new Response(null,{status:204,headers:CORS});
if(method!=="GET"&&method!=="HEAD")return json({error:"Method not allowed"},405);
const head=method==="HEAD",path=url.pathname;
if(path==="/"||path==="/health")return json({name:"Git Nuvio",status:"online",version:MANIFEST.version},200,"no-store",head);
if(path==="/manifest.json")return json(MANIFEST,200,"public, max-age=300",head);
const p=path.split("/").filter(Boolean);
if(p[0]==="catalog"&&p.length>=3){const type=decodeURIComponent(p[1]),id=decodeURIComponent(p[2].replace(/\.json$/,"")),items=ITEMS[id];if(type!=="series"||!items)return json({error:"Catalog not found"},404,"no-store",head);return json({metas:await Promise.all(items.map(x=>metaFor({...x,publicId:"gitnuvio:"+id+":"+x.id})))},200,"public, max-age=60",head);}
if(p[0]==="meta"&&p.length===3){const type=decodeURIComponent(p[1]),id=decodeURIComponent(p[2].replace(/\.json$/,"")),item=type==="series"?ALL.find(x=>x.publicId===id):null;if(!item)return json({meta:null},200,"public, max-age=300",head);return json({meta:await metaFor(item)},200,"public, max-age=900",head);}
return json({error:"Not found"},404);
}};
