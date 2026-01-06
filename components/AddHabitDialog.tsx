'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Habit } from '@/types/habit';
import { HABIT_ICONS, getIconComponent } from '@/lib/habit-icons';

const PRESET_COLORS = [
  { name: 'Blue', value: '#3b82f6' },
  { name: 'Red', value: '#ef4444' },
  { name: 'Green', value: '#22c55e' },
  { name: 'Purple', value: '#8b5cf6' },
  { name: 'Orange', value: '#f97316' },
  { name: 'Pink', value: '#ec4899' },
  { name: 'Cyan', value: '#06b6d4' },
  { name: 'Yellow', value: '#eab308' },
];

const PRESET_HABITS = [
  { name: 'Drink Water', description: 'Stay hydrated', icon: 'Droplet' },
  { name: 'Exercise', description: '30 minutes of activity', icon: 'Dumbbell' },
  { name: 'Read', description: '20 minutes of reading', icon: 'BookOpen' },
  { name: 'Meditate', description: '10 minutes mindfulness', icon: 'Brain' },
  { name: 'Sleep Early', description: 'Get 8 hours sleep', icon: 'Moon' },
  { name: 'Eat Healthy', description: 'Balanced meals', icon: 'Apple' },
  { name: 'Journal', description: 'Write daily reflections', icon: 'PenTool' },
  { name: 'Learn', description: 'Study something new', icon: 'GraduationCap' },
];

interface AddHabitDialogProps {
  onAdd: (habit: Omit<Habit, 'id'>) => void;
}

export function AddHabitDialog({ onAdd }: AddHabitDialogProps) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [selectedColor, setSelectedColor] = useState(PRESET_COLORS[0].value);
  const [selectedIcon, setSelectedIcon] = useState('Target');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim()) {
      alert('Please enter a habit name');
      return;
    }

    const newHabit: Omit<Habit, 'id'> = {
      name: name.trim(),
      description: description.trim(),
      color: selectedColor,
      icon: selectedIcon,
      createdAt: new Date().toISOString().split('T')[0],
      completedDates: [],
    };

    onAdd(newHabit);
    
    // Reset form
    setName('');
    setDescription('');
    setSelectedColor(PRESET_COLORS[0].value);
    setSelectedIcon('Target');
    setOpen(false);
  };

  const handlePresetClick = (preset: typeof PRESET_HABITS[0]) => {
    setName(preset.name);
    setDescription(preset.description);
    setSelectedIcon(preset.icon);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          New Habit
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create New Habit</DialogTitle>
          <DialogDescription>
            Add a new habit to track daily. Choose from presets or create your own.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            {/* Icon Selector */}
            <div className="space-y-2">
              <Label>Choose Icon</Label>
              <div className="grid grid-cols-6 gap-3 p-4 border rounded-lg max-h-[280px] overflow-y-auto">
                {HABIT_ICONS.map((iconName) => {
                  const IconComponent = getIconComponent(iconName);
                  return (
                    <button
                      key={iconName}
                      type="button"
                      onClick={() => setSelectedIcon(iconName)}
                      className={`p-3 rounded-lg transition-all hover:bg-accent ${
                        selectedIcon === iconName
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-secondary'
                      }`}
                      title={iconName}
                    >
                      <IconComponent className="h-7 w-7" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Habit Name */}
            <div className="space-y-2">
              <Label htmlFor="name">
                Habit Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="name"
                placeholder="e.g., Drink 8 glasses of water"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={60}
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">Description (Optional)</Label>
              <Textarea
                id="description"
                placeholder="Add more details about your habit..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                maxLength={200}
              />
            </div>

            {/* Color Picker */}
            <div className="space-y-2">
              <Label>Choose Color</Label>
              <div className="flex gap-3 flex-wrap">
                {PRESET_COLORS.map((color) => (
                  <button
                    key={color.value}
                    type="button"
                    onClick={() => setSelectedColor(color.value)}
                    className={`h-9 w-9 rounded-xl transition-all ${
                      selectedColor === color.value
                        ? 'ring-2 ring-offset-2 ring-primary scale-110'
                        : 'hover:scale-105'
                    }`}
                    style={{ backgroundColor: color.value }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit">Create Habit</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}