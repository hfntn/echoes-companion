import { openDB } from 'idb';
const NAME='echoes-companion', STORE='state', KEY='save-v1';
export type Save={schema:1; updatedAt:string; counts:Record<string,number>; checked:string[]; favorites:string[]; wishlist:string[]; notes:string; goals:string[]; lastSection:string; dark:boolean};
export const emptySave=():Save=>({schema:1,updatedAt:new Date().toISOString(),counts:{},checked:[],favorites:[],wishlist:[],notes:'',goals:[],lastSection:'Accueil',dark:false});
async function db(){return openDB(NAME,1,{upgrade(d){d.createObjectStore(STORE)}})}
export async function readSave():Promise<Save>{try{return (await (await db()).get(STORE,KEY))??emptySave()}catch{return emptySave()}}
export async function writeSave(v:Save){v.updatedAt=new Date().toISOString();await (await db()).put(STORE,v,KEY)}
export async function exportSave(v:Save){const b=new Blob([JSON.stringify(v,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='echoes-companion-sauvegarde.json';a.click();URL.revokeObjectURL(a.href)}
export async function importSave(file:File):Promise<Save>{const x=JSON.parse(await file.text());if(x?.schema!==1||typeof x.counts!=='object'||!Array.isArray(x.checked))throw new Error('Sauvegarde incompatible ou invalide.');return {...emptySave(),...x}}
