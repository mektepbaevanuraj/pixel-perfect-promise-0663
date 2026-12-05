import { Sprout, Droplets, Waves, ShieldCheck, MapPinned, Sparkles } from 'lucide-react';

export const modules = [
  {
    path: '/agro',
    name: 'Agro AI Syr',
    icon: Sprout,
    tone: 'green',
    subtitle: ['Ақылды егінші', 'Умное земледелие', 'Smart farming'],
    description: ['Өсімдік саулығын талдап, егінге күтім жасаңыз.', 'Анализируйте здоровье растений и ухаживайте за урожаем.', 'Understand plant health and care for your crops.'],
  },
  {
    path: '/water',
    name: 'Aqyl Su AI',
    icon: Droplets,
    tone: 'cyan',
    subtitle: ['Ақылды су басқару', 'Умное управление водой', 'Smart water management'],
    description: ['Су қажеттілігін есептеп, суаруды жоспарлаңыз.', 'Рассчитайте потребность в воде и спланируйте полив.', 'Estimate water needs and plan efficient irrigation.'],
  },
  {
    path: '/aral',
    name: 'Aral Monitor AI',
    icon: Waves,
    tone: 'sand',
    subtitle: ['Арал теңізін бақылау', 'Мониторинг Арала', 'Aral Sea monitoring'],
    description: ['Арал теңізінің өзгерістерін және шаң қаупін зерттеңіз.', 'Изучайте изменения Аральского моря и риск пыльных бурь.', 'Explore Aral Sea change and regional dust risk.'],
  },
  {
    path: '/environment',
    name: 'Eco Shield AI',
    icon: ShieldCheck,
    tone: 'blue',
    subtitle: ['Экологиялық бақылау', 'Экологический мониторинг', 'Environmental intelligence'],
    description: ['Ауа райы мен өңірдің экологиялық жағдайын бақылаңыз.', 'Следите за погодой и экологическим состоянием региона.', 'Monitor weather and environmental conditions across the region.'],
  },
  {
    path: '/community',
    name: 'Qyzylorda Solutions AI',
    icon: MapPinned,
    tone: 'gold',
    subtitle: ['Өңірлік шешімдер', 'Региональные решения', 'Regional solutions'],
    description: ['Өңірлік мәселелерді бірге шешіп, өзгеріс жасаңыз.', 'Решайте региональные проблемы вместе с сообществом.', 'Turn local challenges into community-driven solutions.'],
  },
  {
    path: '/assistant',
    name: 'SYR AI',
    icon: Sparkles,
    tone: 'teal',
    subtitle: ['Өңірлік AI көмекші', 'Региональный AI-помощник', 'Your regional AI assistant'],
    description: ['Барлық модуль деректерін бір ақылды жауапқа біріктіріңіз.', 'Объединяйте данные модулей в один понятный ответ.', 'Bring the ecosystem together with one regional intelligence layer.'],
  },
] as const;
