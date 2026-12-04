import { lazy, Suspense } from 'react';
import { ClientOnly } from '@tanstack/react-router';
import type { MapMarker } from './regional-map';
export type { MapMarker };
const RegionalMap=lazy(()=>import('./regional-map'));
export function MapView(props:{markers?:MapMarker[];onPick?:(lat:number,lng:number)=>void;picked?:[number,number]|null;tall?:boolean}){return <div className={`map-wrap ${props.tall?'map-tall':''}`}><ClientOnly fallback={<div className="h-full bg-secondary"/>}><Suspense fallback={<div className="h-full bg-secondary"/>}><RegionalMap {...props}/></Suspense></ClientOnly></div>;}
