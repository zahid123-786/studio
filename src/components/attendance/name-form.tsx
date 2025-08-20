'use client';

import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { UserPlus } from 'lucide-react';

interface NameFormProps {
  onAddPerson: (name: string) => void;
  knownPeopleCount: number;
}

export default function NameForm({ onAddPerson, knownPeopleCount }: NameFormProps) {
  const [name, setName] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onAddPerson(name.trim());
      setName('');
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <UserPlus />
          Add New Person
        </CardTitle>
        <CardDescription>
          Add a new student or employee to the recognition system.
          There are currently {knownPeopleCount} people registered.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name</Label>
            <Input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Jane Doe"
              required
            />
          </div>
          <Button type="submit" className="w-full bg-accent hover:bg-accent/90">
            Add Person
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
