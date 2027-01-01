import {BadRequestException,NotFoundException} from '@nestjs/common';
import {brands,Brand} from './brands';
export const countries=[...new Set(brands.map(x=>x.country))].sort((a,b)=>a.localeCompare(b,'fr'));
export const fold=(s:string)=>s.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().trim();
function int(v:unknown,defaultValue:number,min:number,max:number){if(v===undefined||v==='')return defaultValue;if(typeof v!=='string'||!/^\d+$/.test(v)||Number(v)<min||Number(v)>max)throw new BadRequestException('Pagination invalide.');return Number(v)}
function str(v:unknown){if(v===undefined)return '';if(typeof v!=='string'||v.length>100)throw new BadRequestException('Filtre invalide.');return v.trim()}
export function list(query:Record<string,unknown>={}){
 const q=fold(str(query.q)),country=fold(str(query.country)),sort=str(query.sort)||'name';
 if(!['name','-name','country'].includes(sort))throw new BadRequestException('Tri invalide.');
 const page=int(query.page,1,1,10000),limit=int(query.limit,20,1,200);
 const matches=brands.filter(x=>(!country||fold(x.country)===country)&&(!q||[x.name,x.slug,x.country].some(t=>fold(t).includes(q))));
 matches.sort((a,b)=>sort==='country'?a.country.localeCompare(b.country,'fr')||a.name.localeCompare(b.name,'fr'):sort==='-name'?b.name.localeCompare(a.name,'fr'):a.name.localeCompare(b.name,'fr'));
 return {total:matches.length,page,limit,pages:Math.ceil(matches.length/limit),items:matches.slice((page-1)*limit,page*limit)};
}
export function find(id:string):Brand{const x=brands.find(x=>x.slug===id||String(x.id)===id);if(!x)throw new NotFoundException('Marque introuvable.');return x}
export const csv=(items:readonly Brand[])=>['id,nom,slug,pays',...items.map(x=>[x.id,x.name,x.slug,x.country].map(v=>'"'+String(v).replaceAll('"','""')+'"').join(','))].join('\r\n');
