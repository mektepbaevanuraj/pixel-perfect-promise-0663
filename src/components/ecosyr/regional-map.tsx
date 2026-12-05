import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { Maximize2, Minimize2 } from 'lucide-react';
import { useEcosyr } from '@/lib/ecosyr/context';
import { places } from '@/lib/ecosyr/geo';
export type MapMarker={lat:number;lng:number;title:string;detail?:string;urgency?:string;demo?:boolean};
const colors:Record<string,string>={low:'#34d399',medium:'#22d3ee',high:'#f59e0b',critical:'#ef4444'};
export default function RegionalMap({markers=[],onPick,picked}:{markers?:MapMarker[];onPick?:((lat:number,lng:number)=>void)|undefined;picked?:[number,number]|null|undefined}){
 const ref=useRef<HTMLDivElement>(null);const wrap=useRef<HTMLDivElement>(null);const map=useRef<L.Map|null>(null);const layer=useRef<L.LayerGroup|null>(null);const pin=useRef<L.CircleMarker|null>(null);const pickRef=useRef(onPick);pickRef.current=onPick;const {tr}=useEcosyr();const [full,setFull]=useState(false);
 useEffect(()=>{if(!ref.current)return;const m=L.map(ref.current,{scrollWheelZoom:false}).setView([45.2,64],6);
  const osm=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{attribution:'© OpenStreetMap contributors',maxZoom:19});
  const sat=L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',{attribution:'Imagery © Esri, Maxar, Earthstar Geographics',maxZoom:18});
  const dark=L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',{attribution:'© OpenStreetMap © CARTO',maxZoom:18});
  sat.addTo(m);const settlements=L.layerGroup(places.map(p=>L.circleMarker([p.lat,p.lng],{radius:4,color:'#10b981',fillOpacity:.9,weight:2}).bindPopup(`<b>${p.key}</b><br/>${p.lat.toFixed(3)}, ${p.lng.toFixed(3)}`))).addTo(m);
  layer.current=L.layerGroup().addTo(m);
  L.control.layers({[tr('Спутник (Esri)','Спутник (Esri)','Satellite (Esri)')]:sat,'OpenStreetMap':osm,'Dark':dark},{[tr('Елді мекендер','Населённые пункты','Settlements')]:settlements,[tr('Азаматтар өтініштері','Обращения граждан','Citizen reports')]:layer.current}).addTo(m);
  m.on('click',e=>pickRef.current?.(e.latlng.lat,e.latlng.lng));map.current=m;
  const ro=new ResizeObserver(()=>m.invalidateSize());ro.observe(ref.current);setTimeout(()=>m.invalidateSize(),200);
  return ()=>{ro.disconnect();m.remove();map.current=null;};},[]);
 useEffect(()=>{const g=layer.current;if(!g)return;g.clearLayers();for(const mk of markers)L.circleMarker([mk.lat,mk.lng],{radius:mk.urgency==='critical'?10:7,color:colors[mk.urgency??'medium']??'#22d3ee',fillOpacity:.7,weight:2}).bindPopup(`<b>${mk.title.replace(/</g,'&lt;')}</b>${mk.detail?`<br/>${mk.detail.replace(/</g,'&lt;')}`:''}${mk.demo?'<br/><i>DEMO</i>':''}`).addTo(g);},[markers]);
 useEffect(()=>{const m=map.current;if(!m)return;pin.current?.remove();if(picked){pin.current=L.circleMarker(picked,{radius:9,color:'#fff',fillColor:'#22d3ee',fillOpacity:1,weight:3}).addTo(m);}},[picked]);
 useEffect(()=>{setTimeout(()=>map.current?.invalidateSize(),50);},[full]);
 return <div ref={wrap} className={full?'map-full':'h-full relative'}><div ref={ref} className="regional-map"/><button type="button" className="map-fs" onClick={()=>setFull(!full)} aria-label="Fullscreen">{full?<Minimize2 size={16}/>:<Maximize2 size={16}/>}</button><div className="map-note">{onPick?tr('Орынды таңдау үшін картаны басыңыз','Нажмите на карту, чтобы выбрать место','Click the map to pick a location'):tr('Өңір картасы · OpenStreetMap','Карта региона · OpenStreetMap','Regional map · OpenStreetMap')}{markers.length?` · ${Object.entries(colors).map(([k])=>k).join('/')} = ${tr('шұғылдық','срочность','urgency')}`:''}</div></div>;}
