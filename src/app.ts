import 'reflect-metadata';
import {Controller,Get,Header,Module,Param,Query,Res} from '@nestjs/common';
import {NestFactory} from '@nestjs/core';
import {ExpressAdapter} from '@nestjs/platform-express';
import express,{Express,Response} from 'express';
import {brands} from './brands';
import {countries,list,find,csv} from './catalogue';
import {catalogue,page,esc} from './html';
@Controller()
class CatalogueController {
 @Get() @Header('Content-Type','text/html; charset=utf-8') home(){return catalogue({})}
 @Get('brands') @Header('Content-Type','text/html; charset=utf-8') browse(@Query() query:Record<string,unknown>){return catalogue(query)}
 @Get('brands/:id') @Header('Content-Type','text/html; charset=utf-8') detail(@Param('id') id:string){const b=find(id);return page(b.name+' — Catalogue automobile','<section class="hero"><h1>'+esc(b.name)+'</h1><p>Pays d’origine historique : '+esc(b.country)+'</p><div class="links"><a class="button" href="/api/brands/'+esc(b.slug)+'">Voir JSON</a><a class="button" href="/brands">Retour</a></div></section>')}
 @Get('api/health') health(){return {status:'ok',count:brands.length,stack:'NestJS + Express',version:'1.0.0'}}
 @Get('api/countries') nations(){return {count:countries.length,items:countries}}
 @Get('api/brands') all(@Query() query:Record<string,unknown>){return list(query)}
 @Get('api/brands.csv') export(@Res() res:Response){res.setHeader('Content-Disposition','attachment; filename="car-brands.csv"');res.type('text/csv').send(csv(brands))}
 @Get('api/brands/:id') one(@Param('id') id:string){return find(id)}
 @Get('api/openapi.json') spec(){return {openapi:'3.0.3',info:{title:'Car Brands API',version:'1.0.0',description:'Catalogue indicatif de 200 marques automobiles, historiques et actuelles.'},paths:{'/api/health':{get:{responses:{200:{description:'Santé'}}}},'/api/countries':{get:{responses:{200:{description:'Pays'}}}},'/api/brands':{get:{parameters:['q','country','sort','page','limit'].map(name=>({name,in:'query',schema:{type:['page','limit'].includes(name)?'integer':'string'}})),responses:{200:{description:'Liste paginée'},400:{description:'Filtre invalide'}}}},'/api/brands/{id}':{get:{parameters:[{name:'id',in:'path',required:true,schema:{type:'string'}}],responses:{200:{description:'Marque'},404:{description:'Non trouvée'}}}},'/api/brands.csv':{get:{responses:{200:{description:'CSV'}}}}}}}
}
@Module({controllers:[CatalogueController]}) class AppModule {}
export async function createApp(server:Express=express()){
 server.disable('x-powered-by');
 server.use((_req,res,next)=>{res.setHeader('X-Content-Type-Options','nosniff');res.setHeader('Referrer-Policy','strict-origin-when-cross-origin');res.setHeader('Cache-Control','public, max-age=60');next()});
 const app=await NestFactory.create(AppModule,new ExpressAdapter(server),{logger:false});
 app.enableCors({origin:'*',methods:['GET','HEAD','OPTIONS'],credentials:false});await app.init();return {app,server};
}
