'use client';

import {
  Bar,
  BarChart,
  CartesianGrid,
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
import { ComplianceWeek } from '@/types';
import { Flame } from 'lucide-react';

interface ComplianceChartProps {
  history: ComplianceWeek[];
  trainingStreakWeeks: number;
  programStuck: boolean;
}

export default function ComplianceChart({
  history,
  trainingStreakWeeks,
  programStuck,
}: ComplianceChartProps) {
  const chartData = history.map((w) => ({
    label: w.label,
    suunniteltu: w.planned,
    tehty: w.completed,
    compliance: w.compliancePercent,
  }));

  return (
    <Card className="glass-panel border-line-subtle">
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div>
            <CardTitle>Noudattaminen</CardTitle>
            <CardDescription>Suunniteltu vs tehty viikoittain</CardDescription>
          </div>
          <div className="flex flex-col items-end gap-1 text-right">
            {trainingStreakWeeks > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-positive/15 px-2 py-0.5 text-xs font-semibold text-positive">
                <Flame className="h-3 w-3" />
                {trainingStreakWeeks} vk putki
              </span>
            )}
            {programStuck && (
              <span className="text-xs font-medium text-critical">Ohjelma jumissa</span>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-[240px] w-full min-w-0">
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={chartColors.grid} />
              <XAxis
                dataKey="label"
                axisLine={false}
                tickLine={false}
                tick={{ ...chartTickStyle, fontSize: 12 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ ...chartTickStyle, fontSize: 12 }}
                allowDecimals={false}
              />
              <Tooltip contentStyle={chartTooltipStyle} />
              <Bar
                dataKey="suunniteltu"
                name="Suunniteltu"
                fill="var(--surface-3)"
                radius={[4, 4, 0, 0]}
              />
              <Bar
                dataKey="tehty"
                name="Tehty"
                fill="color-mix(in srgb, var(--positive) 60%, transparent)"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}
