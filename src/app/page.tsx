'use client';

import { useState } from 'react';
import type { Person, AttendanceRecord } from '@/lib/types';
import { initialKnownPeople } from '@/lib/mock-data';

import Header from '@/components/layout/header';
import NameForm from '@/components/attendance/name-form';
import WebcamFeed from '@/components/attendance/webcam-feed';
import AttendanceLog from '@/components/attendance/attendance-log';
import KnownPeopleList from '@/components/attendance/known-people-list';
import { useToast } from "@/hooks/use-toast"


// Mock face encodings. In a real application, these would be generated
// by a face recognition library. Each encoding is a vector of 128 numbers.
const generateMockEncoding = (): number[] => {
  return Array.from({ length: 128 }, () => Math.random() * 2 - 1);
};


export default function Home() {
  const [knownPeople, setKnownPeople] = useState<Person[]>(initialKnownPeople);
  const [attendanceLog, setAttendanceLog] = useState<AttendanceRecord[]>([]);
  const [isRecognizing, setIsRecognizing] = useState(false);
  const { toast } = useToast();

  const handleAddPerson = (name: string) => {
    if (knownPeople.some(p => p.name.toLowerCase() === name.toLowerCase())) {
        toast({
            title: "Duplicate Name",
            description: `A person named ${name} is already registered.`,
            variant: "destructive",
        });
        return;
    }
    const newPerson: Person = {
      name,
      encoding: generateMockEncoding(), // In a real app, you'd capture images and generate this.
    };
    setKnownPeople(prev => [newPerson, ...prev]);
    toast({
        title: "Person Added",
        description: `${name} has been added to the system.`,
    });
  };

  const handleAttendanceMarked = (name: string) => {
    const now = new Date();
    // Check if this person was already marked in the last 30 seconds
    const lastRecord = attendanceLog.find(r => r.name === name);
    if(lastRecord) {
        const timeDiff = now.getTime() - lastRecord.timestamp.getTime();
        if (timeDiff < 30000) {
            return; // Don't log again so soon
        }
    }

    const newRecord: AttendanceRecord = { name, timestamp: now };
    
    setAttendanceLog(prev => [newRecord, ...prev]);

    toast({
        title: "Attendance Marked!",
        description: `${name} checked in at ${now.toLocaleTimeString()}.`,
      })
  };

  return (
    <div className="flex flex-col min-h-screen bg-background font-body">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 h-full">
          
          <div className="lg:col-span-3 flex flex-col gap-8">
            <WebcamFeed 
              knownPeople={knownPeople} 
              onAttendanceMarked={handleAttendanceMarked}
              isRecognizing={isRecognizing}
              setIsRecognizing={setIsRecognizing}
            />
            <NameForm 
              onAddPerson={handleAddPerson} 
            />
            <KnownPeopleList people={knownPeople} />
          </div>

          <div className="lg:col-span-2 flex flex-col">
            <AttendanceLog records={attendanceLog} />
          </div>

        </div>
      </main>
    </div>
  );
}
