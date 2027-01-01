import type {Request,Response} from 'express';
import {createApp} from '../src/app';
let instance:ReturnType<typeof createApp>|undefined;
export default async function handler(req:Request,res:Response){instance??=createApp();const {server}=await instance;return server(req,res)}
