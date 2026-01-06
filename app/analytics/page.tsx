'use client';

import { useHabits } from '@/hooks/useHabits';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useTheme } from 'next-themes';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as BarTooltip, ResponsiveContainer, 
  LineChart, Line, Tooltip as LineTooltip, PieChart, Pie, Cell, Legend 
} from 'recharts';
import { Calendar, BarChart3, TrendingUp, Target, Flame, Trophy, Medal, Award } from 'lucide-react';

export default function Analytics() {
  const { habits, isLoading } = useHabits();
  const { theme } = useTheme();

  if (isLoading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  }

  // Helper to calculate current streak
  const calculateStreak = (completedDates: string[]): number => {
    if (completedDates.length === 0) return 0;
    const sorted = completedDates
      .map(d => new Date(d))
      .sort((a, b) => b.getTime() - a.getTime());

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const lastCompletion = new Date(sorted[0]);
    lastCompletion.setHours(0, 0, 0, 0);

    const daysDiff = Math.floor((today.getTime() - lastCompletion.getTime()) / (1000 * 60 * 60 * 24));
    if (daysDiff > 1) return 0;

    let streak = 1;
    for (let i = 1; i < sorted.length; i++) {
      const diff = Math.floor((sorted[i - 1].getTime() - sorted[i].getTime()) / (1000 * 60 * 60 * 24));
      if (diff === 1) streak++;
      else break;
    }
    return streak;
  };

  // Weekly completion for last 4 weeks
  const getWeeklyData = () => {
    const weeks: { week: string; completions: number }[] = [];
    const today = new Date();

    for (let i = 3; i >= 0; i--) {
      const weekStart = new Date(today.getTime() - (i * 7 + 6) * 24 * 60 * 60 * 1000);
      const weekEnd = new Date(today.getTime() - i * 7 * 24 * 60 * 60 * 1000);

      const weekCompletions = habits.reduce((sum, habit) => {
        const weekCount = habit.completedDates.filter(dateStr => {
          const date = new Date(dateStr);
          return date >= weekStart && date <= weekEnd;
        }).length;
        return sum + weekCount;
      }, 0);

      weeks.push({
        week: `Week ${4 - i}`,
        completions: weekCompletions,
      });
    }

    return weeks;
  };

  // Habit completion rates with habit color
  const getHabitCompletionRates = () => {
    return habits.map(habit => {
      const daysSinceCreation = Math.floor((new Date().getTime() - new Date(habit.createdAt).getTime()) / (1000*60*60*24));
      const possibleDays = Math.max(1, daysSinceCreation);
      const rate = Math.round((habit.completedDates.length / possibleDays) * 100);
      return {
        id: habit.id,
        name: habit.name.substring(0, 20),
        rate: Math.min(100, rate),
        completions: habit.completedDates.length,
        color: habit.color, // Include habit color
        streak: calculateStreak(habit.completedDates),
      };
    }).sort((a, b) => b.rate - a.rate);
  };

  // Last 30 days pie data
  const getCompletionPieData = () => {
    const last30Days = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const completed = habits.reduce((sum, habit) => sum + habit.completedDates.filter(d => new Date(d) >= last30Days).length, 0);
    const possible = habits.length * 30;
    return [
      { name: 'Completed', value: completed, color: '#22c55e' },
      { name: 'Missed', value: possible - completed, color: '#ef4444' },
    ];
  };

  // Top performing habits
  const getTopHabits = () => {
    return habits
      .map(habit => ({ ...habit, streak: calculateStreak(habit.completedDates) }))
      .sort((a, b) => b.streak - a.streak)
      .slice(0, 3);
  };

  const weeklyData = getWeeklyData();
  const habitRates = getHabitCompletionRates();
  const pieData = getCompletionPieData();
  const topHabits = getTopHabits();

  const totalCompletions = habits.reduce((sum, h) => sum + h.completedDates.length, 0);
  const avgCompletionRate = habitRates.length ? Math.round(habitRates.reduce((sum, h) => sum + h.rate, 0)/habitRates.length) : 0;

  if (habits.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12">
          <BarChart3 className="w-16 h-16 mb-4 text-muted-foreground" /> 
          <h3 className="text-xl font-semibold mb-2">No data to analyze yet</h3>
          <p className="text-muted-foreground text-center">Create habits to see analytics!</p>
        </CardContent>
      </Card>
    );
  }

  // Dark mode styles
  const tooltipStyle = {
    backgroundColor: theme === 'dark' ? '#1f2937' : '#fff',
    border: `1px solid ${theme === 'dark' ? '#374151' : '#ccc'}`,
    color: theme === 'dark' ? '#f9fafb' : '#111',
  };
  const cursorStyle = { fill: theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)' };
  const axisStyle = { stroke: theme === 'dark' ? '#9ca3af' : '#4b5563', fontSize: 12 };

  // Simplified hover colors
  const getHoverColor = (color: string) => {
    return theme === 'dark' ? `${color}CC` : `${color}99`; // Add transparency
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
        <p className="text-muted-foreground">Track your progress and insights</p>
      </div>

      {/* Summary Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Habits</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{habits.length}</div>
            <p className="text-xs text-muted-foreground">Active habits tracked</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Total Completions</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalCompletions}</div>
            <p className="text-xs text-muted-foreground">All-time checks</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Avg Completion</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgCompletionRate}%</div>
            <p className="text-xs text-muted-foreground">Across all habits</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">Best Streak</CardTitle>
            <Flame className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{topHabits.length ? topHabits[0].streak : 0}</div>
            <p className="text-xs text-muted-foreground">Days in a row</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Weekly Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Completion Trend</CardTitle>
            <CardDescription>Total completions per week</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke={theme==='dark'?'#374151':'#e5e7eb'} />
                <XAxis dataKey="week" stroke={axisStyle.stroke} />
                <YAxis stroke={axisStyle.stroke} />
                <LineTooltip contentStyle={tooltipStyle} itemStyle={{ color: tooltipStyle.color }} cursor={cursorStyle} />
                <Line 
                  type="monotone" 
                  dataKey="completions" 
                  stroke="#3b82f6" 
                  strokeWidth={2} 
                  dot={{ fill: '#3b82f6', r: 4 }}
                  activeDot={{ 
                    r: 6, 
                    fill: theme === 'dark' ? '#60a5fa' : '#1d4ed8',
                    stroke: theme === 'dark' ? '#93c5fd' : '#3b82f6'
                  }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Completion Pie */}
        <Card>
          <CardHeader>
            <CardTitle>Last 30 Days Overview</CardTitle>
            <CardDescription>Completed vs Missed</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent*100).toFixed(0)}%`}
                  outerRadius={100}
                  dataKey="value"
                  activeShape={{
                    fill: theme === 'dark' ? '#16a34a' : '#22c55e',
                    stroke: theme === 'dark' ? '#15803d' : '#16a34a',
                    strokeWidth: 2,
                  }}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <LineTooltip contentStyle={tooltipStyle} itemStyle={{ color: tooltipStyle.color }} cursor={cursorStyle} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Habit Performance */}
      <Card>
        <CardHeader>
          <CardTitle>Habit Performance</CardTitle>
          <CardDescription>Completion rate since creation</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={habitRates}>
              <CartesianGrid strokeDasharray="3 3" stroke={theme==='dark'?'#374151':'#e5e7eb'} />
              <XAxis dataKey="name" angle={-45} textAnchor="end" stroke={axisStyle.stroke} height={100} />
              <YAxis stroke={axisStyle.stroke} />
              <BarTooltip 
                contentStyle={tooltipStyle} 
                itemStyle={{ color: tooltipStyle.color }} 
                cursor={cursorStyle}
                formatter={(value, name, props) => {
                  // Custom tooltip formatter to show more info
                  const habit = habitRates.find(h => h.id === props.payload.id);
                  return [
                    <div key="tooltip" className="space-y-1">
                      <div className="font-medium">{habit?.name}</div>
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: habit?.color }}
                        />
                        <span>{value}% completion rate</span>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {habit?.completions} total completions • {habit?.streak} day streak
                      </div>
                    </div>
                  ];
                }}
              />
              <Bar
                dataKey="rate"
                radius={[4, 4, 0, 0]}
                // Use each habit's color for its bar
                shape={(props) => {
                  const { x, y, width, height, index } = props;
                  const habit = habitRates[index];
                  return (
                    <rect
                      x={x}
                      y={y}
                      width={width}
                      height={height}
                      fill={habit?.color || '#8b5cf6'}
                      rx={4}
                      ry={4}
                    />
                  );
                }}
                activeBar={(props) => {
                  const { x, y, width, height, index } = props;
                  const habit = habitRates[index];
                  const hoverColor = getHoverColor(habit?.color || '#8b5cf6');
                  return (
                    <rect
                      x={x}
                      y={y}
                      width={width}
                      height={height}
                      fill={hoverColor}
                      rx={4}
                      ry={4}
                      stroke={habit?.color || '#8b5cf6'}
                      strokeWidth={2}
                    />
                  );
                }}
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Top Performers */}
      <Card>
        <CardHeader>
          <CardTitle>Top Performing Habits</CardTitle>
          <CardDescription>Longest current streaks</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topHabits.map((habit, index) => (
              <div key={habit.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Badge 
                    className={`
                      ${index === 0 ? 'bg-yellow-500/20 border-yellow-500/30 text-yellow-600 dark:text-yellow-400' : 
                        index === 1 ? 'bg-gray-400/20 border-gray-400/30 text-gray-600 dark:text-gray-400' : 
                        'bg-amber-700/20 border-amber-700/30 text-amber-700 dark:text-amber-500'}
                      flex items-center gap-1
                    `}
                  >
                    {index === 0 ? (
                      <Trophy className="h-3 w-3" />
                    ) : index === 1 ? (
                      <Medal className="h-3 w-3" />
                    ) : (
                      <Award className="h-3 w-3" />
                    )}
                  </Badge>
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: habit.color }}
                    />
                    <div>
                      <p className="font-medium">{habit.name}</p>
                      <p className="text-sm text-muted-foreground">{habit.completedDates.length} total completions</p>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1">
                    <Flame className="h-4 w-4 text-orange-500" />
                    <span className="font-bold text-lg">{habit.streak}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">day streak</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}