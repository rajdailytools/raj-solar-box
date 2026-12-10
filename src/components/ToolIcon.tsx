import {
  Activity,
  BarChart3,
  BatteryCharging,
  BatteryFull,
  Clock,
  Compass,
  Cpu,
  Grid2x2,
  PiggyBank,
  Scale,
  ShieldCheck,
  Sliders,
  Sun,
  Tag,
  TrendingUp,
  Wrench,
  Zap,
} from 'lucide-react';

interface ToolIconProps {
  name: string;
  className?: string;
}

export function ToolIcon({ name, className = 'w-6 h-6' }: ToolIconProps) {
  switch (name) {
    case 'Grid2x2':
      return <Grid2x2 className={className} />;
    case 'Sun':
      return <Sun className={className} />;
    case 'Zap':
      return <Zap className={className} />;
    case 'Activity':
      return <Activity className={className} />;
    case 'Tag':
      return <Tag className={className} />;
    case 'Wrench':
      return <Wrench className={className} />;
    case 'PiggyBank':
      return <PiggyBank className={className} />;
    case 'TrendingUp':
      return <TrendingUp className={className} />;
    case 'Clock':
      return <Clock className={className} />;
    case 'BatteryCharging':
      return <BatteryCharging className={className} />;
    case 'BatteryFull':
      return <BatteryFull className={className} />;
    case 'Cpu':
      return <Cpu className={className} />;
    case 'Sliders':
      return <Sliders className={className} />;
    case 'Compass':
      return <Compass className={className} />;
    case 'BarChart3':
      return <BarChart3 className={className} />;
    case 'Scale':
      return <Scale className={className} />;
    case 'ShieldCheck':
      return <ShieldCheck className={className} />;
    default:
      return <Sun className={className} />;
  }
}
