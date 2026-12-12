import React from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Calculator,
  Calendar,
  CloudSun,
  Coins,
  Percent,
  QrCode,
  Ruler,
  UserCheck,
} from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import CalculatorTool from '../components/tools/CalculatorTool';
import CurrencyConverterTool from '../components/tools/CurrencyConverterTool';
import QrGeneratorTool from '../components/tools/QrGeneratorTool';
import CalendarTool from '../components/tools/CalendarTool';
import WeatherWidgetTool from '../components/tools/WeatherWidgetTool';
import AgeCalculatorTool from '../components/tools/AgeCalculatorTool';
import PercentageCalculatorTool from '../components/tools/PercentageCalculatorTool';
import UnitConverterTool from '../components/tools/UnitConverterTool';

const TOOLS_LIST = [
  { id: 'calculator', label: 'Kalkulyator', icon: Calculator, component: CalculatorTool },
  { id: 'currency', label: 'Valyuta konvertori', icon: Coins, component: CurrencyConverterTool },
  { id: 'qr', label: 'QR-kod generatori', icon: QrCode, component: QrGeneratorTool },
  { id: 'calendar', label: 'Taqvim (Kalendar)', icon: Calendar, component: CalendarTool },
  { id: 'weather', label: 'Ob-havo vidjeti', icon: CloudSun, component: WeatherWidgetTool },
  { id: 'age', label: 'Yosh kalkulyatori', icon: UserCheck, component: AgeCalculatorTool },
  { id: 'percent', label: 'Foiz kalkulyatori', icon: Percent, component: PercentageCalculatorTool },
  { id: 'unit', label: 'Birliklar konvertori', icon: Ruler, component: UnitConverterTool },
];

export default function ToolsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentTab = searchParams.get('tab') || 'calculator';
  const activeTool = TOOLS_LIST.find((t) => t.id === currentTab) || TOOLS_LIST[0];
  const ActiveComponent = activeTool.component;

  return (
    <div>
      <PageHeader
        title="Kundalik foydali vositalar"
        subtitle="Kalkulyator, valyuta konvertori, QR-kod generatori, O‘zbekiston taqvimi, ob-havo vidjeti, yosh va foiz kalkulyatorlari hamda o‘lchov birliklari konvertori."
        breadcrumbs={[{ label: 'Vositalar' }]}
      />

      <section className="section">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {TOOLS_LIST.map((tool) => {
              const Icon = tool.icon;
              const isActive = tool.id === activeTool.id;
              return (
                <button
                  key={tool.id}
                  type="button"
                  className={`btn btn-sm ${isActive ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => setSearchParams({ tab: tool.id })}
                >
                  <Icon size={16} /> {tool.label}
                </button>
              );
            })}
          </div>

          <div className="fade-up" key={activeTool.id}>
            <h2 style={{ fontSize: '1.45rem', marginBottom: 16 }}>{activeTool.label}</h2>
            <ActiveComponent />
          </div>
        </div>
      </section>
    </div>
  );
}
