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
import { CycleProgressPoint } from '@/types';
import { format } from 'date-fns';
import { fi } from 'date-fns/locale';

interface CycleProgressChartProps {
  data: CycleProgressPoint[];
}

export default function CycleProgressChart({ data }: CycleProgressChartProps) {
  const chartData = data.map((p) => ({
    displayDate: format(new Date(p.date), 'd.M.', { locale: fi }),
    cycleWeek: p.cycleWeek,
    programStuck: p.programStuck,
  }));

  return (
    <Card className="glass-panel border-line-subtle">
      <CardHeader>
        <CardTitle>Jakson eteneminen</CardTitle>
        <CardDescription>Ohjelman viikko treenien aikajärjestyksessä</CardDescription>
      </CardHeader>
      <CardContent>
        {chartData.length < 2 ? (
          <div className="flex h-[200px] items-center justify-center text-sm text-muted-foreground">
            Ei tarpeeksi dataa jakson seurantaan.
          </div>
        ) : (
          <div className="h-[200px] w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <LineChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={chartColors.grid} />
                <XAxis
                  dataKey="displayDate"
                  axisLine={false}
                  tickLine={false}
                  tick={chartTickStyle}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ ...chartTickStyle, fontSize: 12 }}
                  allowDecimals={false}
                />
                <Tooltip contentStyle={chartTooltipStyle} />
                <Line
                  type="stepAfter"
                  dataKey="cycleWeek"
                  name="Viikko"
                  stroke={chartColors.info}
                  strokeWidth={2}
                  dot={{ fill: chartColors.info, r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
