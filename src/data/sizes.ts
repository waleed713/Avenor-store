export type Gender = 'men' | 'women';
export interface SizeRow { eu: number; uk: string; us: string; cm: string }
const row = (eu: number, uk: string, us: string, cm: string): SizeRow => ({ eu, uk, us, cm });

export const SIZE_CHART: Record<Gender, SizeRow[]> = {
  men: [row(39,'5.5','6','24.5'), row(40,'6.5','7','25.0'), row(41,'7','8','26.0'), row(42,'8','9','26.5'), row(43,'9','10','27.5'), row(44,'9.5','10.5','28.0'), row(45,'10.5','11.5','29.0'), row(46,'11','12','29.5')],
  women: [row(35,'2.5','5','22.0'), row(36,'3.5','6','23.0'), row(37,'4','6.5','23.5'), row(38,'5','7.5','24.0'), row(39,'6','8.5','25.0'), row(40,'6.5','9','25.5'), row(41,'7.5','10','26.0'), row(42,'8','10.5','27.0')],
};
export const ALL_EU = Array.from(new Set([...SIZE_CHART.women, ...SIZE_CHART.men].map((r) => r.eu))).sort((a, b) => a - b);

export const FIT_NOTES: Record<string, string> = {
  sneakers: 'Measure heel to longest toe while standing. Between sizes, choose the larger one.',
  formal: 'Lace-up fit should feel close across the instep without pressing the toes.',
  loafers: 'Loafers should hold the heel gently. Between sizes, try the smaller half step if your feet are narrow.',
  sandals: 'Your heel should sit fully on the footbed with a small margin around the toes.',
  heels: 'Pointed toes feel closer at the front. Between sizes or with wider feet, choose the larger one.',
  slides: 'Choose your usual size. Between sizes, choose the larger one.',
  boots: 'Allow for the sock you will wear. The elastic panels should feel snug on first wear.',
};
