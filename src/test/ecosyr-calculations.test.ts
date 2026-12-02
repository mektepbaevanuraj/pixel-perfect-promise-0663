import { describe,it,expect } from 'vitest';
import { baseline,scenarioPreset,simulate,estimateWater } from '@/lib/ecosyr/calculations';
describe('ECOSYR scenario rules',()=>{
 it('reduces water availability by 20%',()=>{expect(scenarioPreset('water').water).toBe(80);expect(simulate(scenarioPreset('water')).supply).toBe(Math.round(simulate(baseline).supply*.8));});
 it('increases temperature by 4°C',()=>{expect(scenarioPreset('heat').temperature).toBe(29);expect(simulate(scenarioPreset('heat')).demand).toBeGreaterThan(simulate(baseline).demand);});
 it('increases field area by 15%',()=>{expect(scenarioPreset('area').area).toBe(115);});
 it('rejects non-positive field areas',()=>{expect(()=>estimateWater(0,'rice','drip')).toThrow();});
 it('calculates gross demand from crop depth and efficiency',()=>{expect(estimateWater(10,'rice','drip')).toBe(133333);});
});
