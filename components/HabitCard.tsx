'use client';

import { Habit } from '@/types/habit';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Flame, Trash2, Calendar, TrendingUp } from 'lucide-react';
import { getIconComponent } from '@/lib/habit-icons';
import { useState } from 'react';

interface HabitCardProps {
  habit: Habit;
  isCompleted: boolean;
  onToggle: () => void;
  onDelete: () => void;
  currentStreak: number;
}

export function HabitCard({ 
  habit, 
  isCompleted, 
  onToggle, 
  onDelete,
  currentStreak 
}: HabitCardProps) {
  const [showDetails, setShowDetails] = useState(false);
  
  const HabitIcon = getIconComponent(habit.icon);

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm(`Are you sure you want to delete "${habit.name}"?`)) {
      onDelete();
    }
  };

  // Calculate longest streak
  const calculateLongestStreak = (): number => {
    if (habit.completedDates.length === 0) return 0;
    
    const sorted = habit.completedDates
      .map(d => new Date(d))
      .sort((a, b) => a.getTime() - b.getTime());
    
    let longestStreak = 1;
    let tempStreak = 1;
    
    for (let i = 1; i < sorted.length; i++) {
      const current = new Date(sorted[i]);
      const previous = new Date(sorted[i - 1]);
      current.setHours(0, 0, 0, 0);
      previous.setHours(0, 0, 0, 0);
      
      const diff = Math.floor(
        (current.getTime() - previous.getTime()) / (1000 * 60 * 60 * 24)
      );
      
      if (diff === 1) {
        tempStreak++;
        longestStreak = Math.max(longestStreak, tempStreak);
      } else {
        tempStreak = 1;
      }
    }
    
    return longestStreak;
  };

  // Calculate completion rate for last 30 days
  const getCompletionRate = (): number => {
    const today = new Date();
    const thirtyDaysAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);
    
    const recentCompletions = habit.completedDates.filter(dateStr => {
      const date = new Date(dateStr);
      return date >= thirtyDaysAgo && date <= today;
    });
    
    return Math.round((recentCompletions.length / 30) * 100);
  };

  const longestStreak = calculateLongestStreak();
  const completionRate = getCompletionRate();

  return (
    <Card 
      className="transition-all hover:shadow-md cursor-pointer"
      onClick={() => setShowDetails(!showDetails)}
    >
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          {/* Icon with color */}
          <div 
            className="p-2 rounded-lg flex-shrink-0"
            style={{ backgroundColor: `${habit.color}20` }}
          >
            <HabitIcon 
              className="h-6 w-6" 
              style={{ color: habit.color }}
            />
          </div>

          {/* Checkbox */}
          <div 
            onClick={(e) => {
              e.stopPropagation();
              onToggle();
            }}
            className="pt-1"
          >
            <Checkbox 
              checked={isCompleted}
              className="h-6 w-6"
            />
          </div>

          {/* Content */}
          <div className="flex-1 space-y-3">
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h3 className="font-semibold text-lg leading-tight">
                  {habit.name}
                </h3>
                {habit.description && (
                  <p className="text-sm text-muted-foreground mt-1">
                    {habit.description}
                  </p>
                )}
              </div>

              <Button
                variant="ghost"
                size="icon"
                onClick={handleDelete}
                className="h-8 w-8 text-muted-foreground hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>

            {/* Stats Row */}
            <div className="flex items-center gap-4 flex-wrap">
              {/* Current Streak */}
              <div className="flex items-center gap-1.5">
                <Flame className={`h-4 w-4 ${currentStreak > 0 ? 'text-orange-500' : 'text-muted-foreground'}`} />
                <span className="text-sm font-medium">
                  {currentStreak} {currentStreak === 1 ? 'day' : 'days'}
                </span>
              </div>

              {/* Completion Rate */}
              <Badge variant="secondary" className="text-xs">
                {completionRate}% last 30 days
              </Badge>

              {/* Status Badge */}
              {isCompleted ? (
                <Badge variant="default" className="bg-green-500 text-xs">
                  ✓ Done
                </Badge>
              ) : (
                <Badge variant="outline" className="text-xs">
                  Pending
                </Badge>
              )}
            </div>

            {/* Expanded Details */}
            {showDetails && (
              <div className="pt-3 border-t space-y-2">
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Best Streak:</span>
                    <span className="font-medium">{longestStreak} days</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Total:</span>
                    <span className="font-medium">{habit.completedDates.length} completions</span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  Started {new Date(habit.createdAt).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </p>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}