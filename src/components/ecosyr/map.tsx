import { lazy, Suspense } from 'react';
import { ClientOnly } from '@tanstack/react-router';
const RegionalMap=lazy(()=>import('./regional-map'));
export function MapView(){return <div className="map-wrap"><ClientOnly fallback={<div className="h-full bg-secondary"/>}><Suspense fallback={<div className="h-full bg-secondary"/>}><RegionalMap/></Suspense></ClientOnly></div>;}
