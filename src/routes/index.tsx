import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Droplets, Layers, MapPin, Sparkles, Thermometer, Wind } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PageHeading } from '@/components/ecosyr/shell';
import { MapView } from '@/components/ecosyr/map';
import { useEcosyr, pageHead } from '@/lib/ecosyr/context';
import { modules } from '@/lib/ecosyr/modules';
import { useWeather } from '@/lib/ecosyr/weather';
import landscape from '@/assets/landscape.asset.json';

export const Route = createFileRoute('/')({
  head: () => pageHead('Discover. Analyze. Protect.', 'ECOSYR AI connects farming, water, the Aral Sea and environmental intelligence for Kyzylorda.'),
  component: Index,
});

function Index() {
  const { tr, demo, setDemo } = useEcosyr();
  const navigate = useNavigate();
  const weather = useWeather();
  const [question, setQuestion] = useState('');
  const current = weather.data?.current;
  const metrics = [
    { icon: Thermometer, label: tr('Қызылорда температурасы', 'Температура в Кызылорде', 'Kyzylorda temperature'), value: current?.temperature_2m, unit: '°C' },
    { icon: Wind, label: tr('Жел жылдамдығы', 'Скорость ветра', 'Wind speed'), value: current?.wind_speed_10m, unit: tr('км/сағ', 'км/ч', 'km/h') },
    { icon: Droplets, label: tr('Ауа ылғалдылығы', 'Влажность воздуха', 'Relative humidity'), value: current?.relative_humidity_2m, unit: '%' },
    { icon: Layers, label: tr('Дерек мәртебесі', 'Статус данных', 'Data status'), value: current ? 'LIVE' : '—', unit: current ? tr('модель', 'модель', 'model') : tr('жоқ', 'нет', 'unavailable') },
  ];

  return (
    <>
      <PageHeading
        title={tr('Сыр өңірінің тұрақты болашағы — жасанды интеллектпен', 'Устойчивое будущее Сырдарьи — с искусственным интеллектом', 'A sustainable future for the Syr region — powered by AI')}
        description={tr('Қызылордаға арналған экологиялық және аграрлық интеллект.', 'Экологический и аграрный интеллект для Кызылорды.', 'Environmental and agricultural intelligence for Kyzylorda.')}
      />

      <section className="hero hero-command">
        <img className="hero-img" src={landscape.url} alt="Syr Darya river, agricultural fields and desert landscape" />
        <div className="hero-grid-lines" aria-hidden="true" />
        <div className="hero-content">
          <div className="eyebrow"><Sparkles size={12} />{tr('ECOSYR · ӨҢІРЛІК ИНТЕЛЛЕКТ', 'ECOSYR · РЕГИОНАЛЬНЫЙ ИНТЕЛЛЕКТ', 'ECOSYR · REGIONAL INTELLIGENCE')}</div>
          <h2>ECOSYR AI<br />{tr('Зертте. Талда.', 'Исследуй. Анализируй.', 'Discover. Analyze.')}<br /><span>{tr('Қорға.', 'Защищай.', 'Protect.')}</span></h2>
          <p>{tr('Су, егіншілік, ауа райы және Арал экожүйесі туралы нақты деректерді бір ақылды ортада біріктіріңіз.', 'Объединяйте данные о воде, сельском хозяйстве, погоде и экосистеме Арала в одном интеллектуальном пространстве.', 'Connect water, agriculture, weather and the Aral ecosystem in one intelligent workspace.')}</p>
          <div className="hero-actions">
            <Button size="sm" onClick={() => navigate({ to: '/assistant', search: { q: '' } })}><Sparkles />{tr('AI талдауын бастау', 'Начать AI-анализ', 'Start AI analysis')}</Button>
            <Button asChild size="sm" variant="secondary"><Link to="/aral"><MapPin />{tr('Экологиялық картаны ашу', 'Открыть экокарту', 'Open eco map')}</Link></Button>
            <Button asChild variant="outline" size="sm"><Link to="/aral"><ArrowUpRight />{tr('Аралды зерттеу', 'Исследовать Арал', 'Explore the Aral')}</Link></Button>
          </div>
        </div>
        <div className="hero-side-note"><span className="status-dot" />{tr('Тірі дерек қабаты', 'Слой живых данных', 'Live data layer')}<strong>44.85° N · 65.50° E</strong></div>
        <div className="hero-caption"><MapPin size={10} className="inline mr-1" />Syr Darya · {tr('спутниктік көрініс', 'спутниковый вид', 'satellite view')}</div>
      </section>

      <div className="metric-grid live-metrics">
        {metrics.map(({ icon: Icon, label, value, unit }) => (
          <div className="metric" key={label}>
            <div className="metric-top"><span>{label}</span><Icon /></div>
            <div className="metric-value">{value ?? '—'}<small>{unit}</small></div>
            <div className="metric-source">{current ? `Open-Meteo · ${current.time.replace('T', ' ')}` : tr('Дерек қолжетімсіз', 'Данные недоступны', 'Data unavailable')}</div>
          </div>
        ))}
      </div>

      <section className="ecosystem-panel">
        <div className="section-heading"><div><div className="eyebrow"><span className="status-dot" />{tr('ECOSYR INTELLIGENCE', 'ECOSYR INTELLIGENCE', 'ECOSYR INTELLIGENCE')}</div><h2>{tr('Біртұтас экологиялық талдау', 'Единый экологический анализ', 'One connected intelligence layer')}</h2><p>{tr('Әр модуль келесісіне контекст береді — шешім дерекпен бірге қозғалады.', 'Каждый модуль передаёт контекст следующему — решения движутся вместе с данными.', 'Each module passes context forward, so decisions move with the data.')}</p></div><span className="tiny-label">{tr('6 МОДУЛЬ · 1 ЭКОЖҮЙЕ', '6 МОДУЛЕЙ · 1 ЭКОСИСТЕМА', '6 MODULES · 1 ECOSYSTEM')}</span></div>
        <div className="intelligence-flow">
          <Link to="/environment" className="flow-node"><Wind /><span>{tr('Ауа райы', 'Погода', 'Weather')}</span><small>Eco Shield AI</small></Link>
          <ArrowRight className="flow-arrow" />
          <Link to="/aral" className="flow-node"><Layers /><span>{tr('Шаң қаупі', 'Риск пыли', 'Dust risk')}</span><small>Aral Monitor AI</small></Link>
          <ArrowRight className="flow-arrow" />
          <Link to="/agro" className="flow-node"><Sparkles /><span>{tr('Егін әсері', 'Влияние на урожай', 'Crop impact')}</span><small>Agro AI Syr</small></Link>
          <ArrowRight className="flow-arrow" />
          <Link to="/water" className="flow-node"><Droplets /><span>{tr('Су жоспары', 'План воды', 'Water plan')}</span><small>Aqyl Su AI</small></Link>
          <ArrowRight className="flow-arrow" />
          <Link to="/assistant" className="flow-node flow-node-highlight"><Sparkles /><span>SYR AI</span><small>{tr('Біртұтас жауап', 'Единый ответ', 'Unified answer')}</small></Link>
        </div>
      </section>

      <section className="module-section">
        <div className="section-heading"><div><h2>{tr('Алты ақылды модуль. Бір өңір.', 'Шесть умных модулей. Один регион.', 'Six intelligent modules. One region.')}</h2><p>{tr('Қызылорданың тұрақты дамуына арналған құралдар.', 'Инструменты для устойчивого развития Кызылорды.', 'Purpose-built tools for a more resilient Kyzylorda.')}</p></div><span className="tiny-label">{tr('ДЕРЕКПЕН БАСҚАРЫЛАДЫ', 'УПРАВЛЯЕТСЯ ДАННЫМИ', 'DATA-DRIVEN')}</span></div>
        <div className="module-grid">{modules.map((module, index) => <Link to={module.path} className={`module-card module-card-${module.tone}`} key={module.path}><div className="module-card-top"><div className={`module-icon tone-${module.tone}`}><module.icon strokeWidth={1.6} /></div><span className="module-number">0{index + 1}</span></div><span className="module-subtitle">{tr(module.subtitle[0], module.subtitle[1], module.subtitle[2])}</span><h3>{module.name}</h3><p>{tr(module.description[0], module.description[1], module.description[2])}</p><div className="module-open">{tr('Модульді ашу', 'Открыть модуль', 'Open module')}<ArrowUpRight /></div></Link>)}</div>
      </section>

      <div className="lower-grid">
        <section><div className="section-heading"><div><h2>{tr('Өңір картасы', 'Карта региона', 'Regional map')}</h2><p>{tr('Сырдария бойындағы негізгі нүктелер', 'Ключевые точки вдоль Сырдарьи', 'Key points along the Syr Darya')}</p></div><Link to="/aral" className="tiny-label">{tr('Толық карта', 'Полная карта', 'Full map')} <ArrowUpRight className="inline" size={12} /></Link></div><MapView /></section>
        <section><div className="section-heading"><div><h2>{tr('SYR AI-мен сөйлесіңіз', 'Поговорите с SYR AI', 'Ask SYR AI')}</h2><p>{tr('Өңір туралы сұрағыңызға жауап алыңыз.', 'Получите ответ о вашем регионе.', 'Get a grounded answer about your region.')}</p></div><Sparkles size={17} className="text-primary" /></div><div className="assistant-teaser"><div className="flex items-center gap-3"><div className="module-icon tone-teal"><Sparkles /></div><div><h3 className="font-semibold">SYR AI</h3><span className="tiny-label">{tr('Сіздің өңірлік көмекшіңіз', 'Ваш региональный помощник', 'Your regional intelligence companion')}</span></div></div><p>{tr('Су, егіншілік, ауа райы немесе Арал теңізі туралы сұрағыңыз бар ма? Бірге зерттейік.', 'Есть вопрос о воде, сельском хозяйстве, погоде или Аральском море? Давайте разберёмся вместе.', 'Have a question about water, farming, weather or the Aral Sea? Let’s explore it together.')}</p><div className="prompt-input"><input aria-label="Ask SYR AI" value={question} onChange={event => setQuestion(event.target.value)} placeholder={tr('Сұрағыңызды жазыңыз...', 'Напишите ваш вопрос...', 'Ask a question...')} /><Button asChild size="icon"><Link to="/assistant" search={{ q: question }} aria-label="Send question"><ArrowRight /></Link></Button></div></div></section>
      </div>

      <div className="demo-strip"><div><span className="eyebrow"><Sparkles size={12} />{tr('HACKATHON DEMO', 'HACKATHON DEMO', 'HACKATHON DEMO')}</span><h3>{tr('Арал шаңынан өңірлік шешімге дейін', 'От пыли Арала к региональному решению', 'From Aral dust to regional action')}</h3><p>{tr('Бір сценарийде карта, ауа райы, егін, су және AI кеңесін байланыстырып көріңіз.', 'Свяжите карту, погоду, урожай, воду и AI-рекомендации в одном сценарии.', 'Connect maps, weather, crops, water and AI guidance in one guided scenario.')}</p></div><Button variant={demo ? 'secondary' : 'default'} onClick={() => { setDemo(true); navigate({ to: '/aral' }); }}>{demo ? tr('Демо қосулы', 'Демо включено', 'Demo enabled') : tr('Демонстрацияны бастау', 'Запустить демонстрацию', 'Start demonstration')}<ArrowRight /></Button></div>
    </>
  );
}
