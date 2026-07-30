'use client';

import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  chartColors,
  chartTooltipStyle,
  chartTickStyle,
} from '@/lib/charts/theme';

interface VolumeDataPoint {
  label: string;
  volume: number;
}

interface VolumeChartProps {
  data: VolumeDataPoint[];
}

export default function VolumeChart({ data }: VolumeChartProps) {
  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle>Viikottainen Volyymi</CardTitle>
        <CardDescription>Nostettu kokonaiskuorma viikoittain (kg)</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full min-w-0">
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={chartColors.grid} />
              <XAxis
                dataKey="label"
                axisLine={false}
                tickLine={false}
                tick={{ ...chartTickStyle, fontSize: 12 }}
                dy={10}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ ...chartTickStyle, fontSize: 12 }}
              />
              <Tooltip
                cursor={{ fill: 'var(--surface-2)' }}
                contentStyle={chartTooltipStyle}
                itemStyle={{ color: chartColors.primary, fontWeight: 'bold' }}
              />
              <Bar
                dataKey="volume"
                fill={chartColors.primary}
                radius={[4, 4, 0, 0]}
                name="Volyymi (kg)"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
