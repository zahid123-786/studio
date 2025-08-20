import type { Person } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Users } from 'lucide-react';

interface KnownPeopleListProps {
  people: Person[];
}

export default function KnownPeopleList({ people }: KnownPeopleListProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users />
          Registered People
        </CardTitle>
        <CardDescription>
          There are currently {people.length} people registered in the system.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-48 rounded-md border">
          <div className="p-4">
            {people.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center">No people registered yet.</p>
            ) : (
              <ul className="space-y-2">
                {people.map((person, index) => (
                  <li key={index} className="text-sm">
                    {person.name}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
