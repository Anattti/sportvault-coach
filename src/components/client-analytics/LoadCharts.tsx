'use client';

import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Line,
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
import { LoadMetrics } from '@/types';
import { AlertTriangle } from 'lucide-react';

interface LoadChartsProps {
  load: LoadMetrics;
}

export default function LoadCharts({ load }: LoadChartsProps) {
  const combinedData = load.weeklyVolume.map((vol, i) => ({
    label: vol.label,
    volume: vol.value,
    sessions: load.weeklySessions[i]?.value ?? 0,
    isCurrentWeek: vol.isCurrentWeek,
  }));

  return (
    <div className="space-y-6">
      <Card className="glass-panel border-line-subtle">
        <CardHeader>
          <div className="flex items-start justify-between gap-4">
            <div>
              <CardTitle>Kuormitus</CardTitle>
              <CardDescription>Volyymi ja treenimäärä viikoittain</CardDescription>
            </div>
            {load.acwr != null && (
              <div className="text-right">
                <p className="text-xs text-muted-foreground uppercase tracking-wider">ACWR</p>
                <p
                  className={`text-2xl font-bold tabular-nums ${
                    load.acwrWarning ? 'text-critical' : 'text-foreground'
                  }`}
                >
                  {load.acwr}
                </p>
              </div>
            )}
          </div>
        </CardHeader>
        <CardContent>
          {load.acwrWarning && (
            <div className="mb-4 flex items-center gap-2 rounded-lg bg-critical/10 px-3 py-2 text-sm text-critical ring-1 ring-critical/20">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              Kuormitus korkea (ACWR &gt; 1,5) — tarkista palautuminen ja RPE.
            </div>
          )}
          <div className="h-[280px] w-full min-w-0">
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <ComposedChart data={combinedData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={chartColors.grid} />
                <XAxis
                  dataKey="label"
                  axisLine={false}
                  tickLine={false}
                  tick={{ ...chartTickStyle, fontSize: 12 }}
                />
                <YAxis
                  yAxisId="volume"
                  axisLine={false}
                  tickLine={false}
                  tick={{ ...chartTickStyle, fontSize: 12 }}
                />
                <YAxis
                  yAxisId="sessions"
                  orientation="right"
                  axisLine={false}
                  tickLine={false}
                  tick={{ ...chartTickStyle, fontSize: 12 }}
                  allowDecimals={false}
                />
                <Tooltip contentStyle={chartTooltipStyle} />
                <Bar
                  yAxisId="volume"
                  dataKey="volume"
                  name="Volyymi (kg)"
                  fill="color-mix(in srgb, var(--positive) 60%, transparent)"
                  radius={[4, 4, 0, 0]}
                />
                <Line
                  yAxisId="sessions"
                  type="monotone"
                  dataKey="sessions"
                  name="Treenit"
                  stroke={chartColors.foreground}
                  strokeWidth={2}
                  dot={{ fill: chartColors.foreground, r: 3 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
