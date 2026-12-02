import { useQuery } from '@tanstack/react-query';
import { z } from 'zod';
const schema=z.object({current:z.object({time:z.string(),temperature_2m:z.number(),relative_humidity_2m:z.number(),wind_speed_10m:z.number(),precipitation:z.number()}),hourly:z.object({time:z.array(z.string()),temperature_2m:z.array(z.number())})});
export function useWeather(){return useQuery({queryKey:['kyzylorda-weather'],queryFn:async()=>{const res=await fetch('https://api.open-meteo.com/v1/forecast?latitude=44.85&longitude=65.50&current=temperature_2m,relative_humidity_2m,wind_speed_10m,precipitation&hourly=temperature_2m&forecast_days=1&timezone=Asia%2FAlmaty');if(!res.ok)throw new Error('Weather unavailable');return schema.parse(await res.json());},staleTime:600000,retry:1});}
