const MAP_KEY = 'url_shortener_map_v1';


function loadMap(){
try{ const raw = localStorage.getItem(MAP_KEY); return raw ? JSON.parse(raw) : {}; }catch(e){ return {}; }
}
function saveMap(map){
try{ localStorage.setItem(MAP_KEY, JSON.stringify(map)); }catch(e){}
}


const storage = {
getAll: () => loadMap(),
get: (code) => loadMap()[code] || null,
set: (code, data) => { const map = loadMap(); map[code] = data; saveMap(map); },
has: (code) => !!loadMap()[code],
delete: (code) => { const map = loadMap(); delete map[code]; saveMap(map); }
};


export default storage;