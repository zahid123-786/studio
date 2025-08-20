import { UserCheck } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-card shadow-md">
      <div className="container mx-auto px-4 py-4 flex items-center">
        <UserCheck className="w-8 h-8 text-primary mr-3" />
        <h1 className="text-2xl font-bold text-primary">
          FaceCheck In
        </h1>
      </div>
    </header>
  );
}
