const STORAGE_KEY = 'url_shortener_logs_v1';


function loadLogs(){
try{
const raw = localStorage.getItem(STORAGE_KEY);
return raw ? JSON.parse(raw) : [];
}catch(e){
return [];
}
}
function saveLogs(logs){
try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(logs)); } catch(e){}
}


const logger = {
info: (message, meta) => {
const logs = loadLogs();
logs.push({ level: 'INFO', message: String(message), meta: meta||null, ts: new Date().toISOString() });
saveLogs(logs);
},
error: (message, meta) => {
const logs = loadLogs();
logs.push({ level: 'ERROR', message: String(message), meta: meta||null, ts: new Date().toISOString() });
saveLogs(logs);
},
getAll: () => loadLogs(),
clear: () => { saveLogs([]); }
};


export default logger;