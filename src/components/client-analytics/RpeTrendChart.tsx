'use client';

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  chartColors,
  chartTooltipStyle,
  chartTickStyle,
} from '@/lib/charts/theme';
import { WeeklyMetricPoint } from '@/types';

interface RpeTrendChartProps {
  data: WeeklyMetricPoint[];
}

export default function RpeTrendChart({ data }: RpeTrendChartProps) {
  const chartData = data.filter((d) => d.value > 0);

  return (
    <Card className="glass-panel border-line-subtle">
      <CardHeader>
        <CardTitle>RPE-trendi</CardTitle>
        <CardDescription>Keskimääräinen koettu rasitus viikoittain</CardDescription>
      </CardHeader>
      <CardContent>
        {chartData.length < 2 ? (
          <div className="flex h-[220px] items-center justify-center text-sm text-muted-foreground">
            Ei tarpeeksi RPE-dataa kaavioon.
          </div>
        ) : (
          <div className="h-[220px] w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <LineChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={chartColors.grid} />
                <XAxis
                  dataKey="label"
                  axisLine={false}
                  tickLine={false}
                  tick={{ ...chartTickStyle, fontSize: 12 }}
                />
                <YAxis
                  domain={[0, 10]}
                  axisLine={false}
                  tickLine={false}
                  tick={{ ...chartTickStyle, fontSize: 12 }}
                />
                <Tooltip contentStyle={chartTooltipStyle} />
                <Line
                  type="monotone"
                  dataKey="value"
                  name="RPE"
                  stroke={chartColors.warning}
                  strokeWidth={2}
                  dot={{ fill: chartColors.warning, r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
