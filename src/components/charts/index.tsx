import * as React from 'react';
import {
  BarChart as RechartsBarChart,
  LineChart as RechartsLineChart,
  PieChart as RechartsPieChart,
  AreaChart as RechartsAreaChart,
  Bar,
  Line,
  Pie,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Cell,
  ResponsiveContainer
} from 'recharts';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';

interface ChartProps {
  data: any[];
  height?: number | string;
  width?: number | string;
  className?: string;
}

interface BarChartProps extends ChartProps {
  xAxisDataKey: string;
  bars: {
    dataKey: string;
    fill?: string;
    name?: string;
  }[];
}

interface LineChartProps extends ChartProps {
  xAxisDataKey: string;
  lines: {
    dataKey: string;
    stroke?: string;
    name?: string;
  }[];
}

interface AreaChartProps extends ChartProps {
  xAxisDataKey: string;
  areas: {
    dataKey: string;
    fill?: string;
    name?: string;
  }[];
}

interface PieChartProps extends ChartProps {
  dataKey: string;
  nameKey?: string;
  colors?: string[];
}

export const BarChart: React.FC<BarChartProps> = ({ 
  data, 
  xAxisDataKey, 
  bars, 
  height = 300, 
  width = "100%",
  className
}) => {
  const config = bars.reduce((acc, bar) => {
    acc[bar.dataKey] = {
      label: bar.name || bar.dataKey,
      color: bar.fill
    };
    return acc;
  }, {} as Record<string, any>);

  return (
    <ChartContainer config={config} className={className}>
      <RechartsBarChart data={data} width={width} height={height}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey={xAxisDataKey} />
        <YAxis />
        <Tooltip content={<ChartTooltipContent />} />
        <Legend />
        {bars.map((bar, index) => (
          <Bar 
            key={bar.dataKey} 
            dataKey={bar.dataKey} 
            name={bar.name || bar.dataKey}
            fill={bar.fill || `var(--color-${bar.dataKey}, hsl(var(--primary)))`} 
          />
        ))}
      </RechartsBarChart>
    </ChartContainer>
  );
};

export const LineChart: React.FC<LineChartProps> = ({ 
  data, 
  xAxisDataKey, 
  lines, 
  height = 300, 
  width = "100%",
  className
}) => {
  const config = lines.reduce((acc, line) => {
    acc[line.dataKey] = {
      label: line.name || line.dataKey,
      color: line.stroke
    };
    return acc;
  }, {} as Record<string, any>);

  return (
    <ChartContainer config={config} className={className}>
      <RechartsLineChart data={data} width={width} height={height}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey={xAxisDataKey} />
        <YAxis />
        <Tooltip content={<ChartTooltipContent />} />
        <Legend />
        {lines.map((line, index) => (
          <Line 
            key={line.dataKey} 
            type="monotone" 
            dataKey={line.dataKey} 
            name={line.name || line.dataKey}
            stroke={line.stroke || `var(--color-${line.dataKey}, hsl(var(--primary)))`}
            activeDot={{ r: 6 }}
          />
        ))}
      </RechartsLineChart>
    </ChartContainer>
  );
};

export const AreaChart: React.FC<AreaChartProps> = ({ 
  data, 
  xAxisDataKey, 
  areas, 
  height = 300, 
  width = "100%",
  className
}) => {
  const config = areas.reduce((acc, area) => {
    acc[area.dataKey] = {
      label: area.name || area.dataKey,
      color: area.fill
    };
    return acc;
  }, {} as Record<string, any>);

  return (
    <ChartContainer config={config} className={className}>
      <RechartsAreaChart data={data} width={width} height={height}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey={xAxisDataKey} />
        <YAxis />
        <Tooltip content={<ChartTooltipContent />} />
        <Legend />
        {areas.map((area, index) => (
          <Area 
            key={area.dataKey} 
            type="monotone" 
            dataKey={area.dataKey} 
            name={area.name || area.dataKey}
            fill={area.fill || `var(--color-${area.dataKey}, hsl(var(--primary-lighter)))`}
            stroke={`var(--color-${area.dataKey}, hsl(var(--primary)))`}
          />
        ))}
      </RechartsAreaChart>
    </ChartContainer>
  );
};

export const PieChart: React.FC<PieChartProps> = ({ 
  data, 
  dataKey, 
  nameKey = "name", 
  colors = [
    "hsl(var(--primary))",
    "hsl(var(--secondary))",
    "hsl(var(--accent))",
    "hsl(var(--muted))"
  ],
  height = 300, 
  width = "100%",
  className
}) => {
  const config = data.reduce((acc, item) => {
    const key = item[nameKey];
    if (typeof key === 'string') {
      acc[key] = {
        label: key
      };
    }
    return acc;
  }, {} as Record<string, any>);

  return (
    <ChartContainer config={config} className={className}>
      <RechartsPieChart width={width} height={height}>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          outerRadius={80}
          fill="hsl(var(--primary))"
          dataKey={dataKey}
          nameKey={nameKey}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
          ))}
        </Pie>
        <Tooltip content={<ChartTooltipContent />} />
        <Legend />
      </RechartsPieChart>
    </ChartContainer>
  );
};