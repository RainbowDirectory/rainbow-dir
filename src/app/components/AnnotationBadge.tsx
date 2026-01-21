/**
 * Annotation Badge Component
 * 
 * Displays implementation notes and technical annotations
 * for developers reviewing the prototype
 */

import { Info } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';

interface AnnotationBadgeProps {
  title: string;
  notes: string[];
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}

export function AnnotationBadge({ 
  title, 
  notes, 
  position = 'top-right' 
}: AnnotationBadgeProps) {
  const [isOpen, setIsOpen] = useState(false);

  const positionClasses = {
    'top-left': 'top-4 left-4',
    'top-right': 'top-4 right-4',
    'bottom-left': 'bottom-4 left-4',
    'bottom-right': 'bottom-4 right-4',
  };

  return (
    <div className={`fixed ${positionClasses[position]} z-50`}>
      <Button
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        className="bg-purple-600 hover:bg-purple-700 shadow-lg"
      >
        <Info className="w-4 h-4 mr-2" />
        💡 Dev Notes
      </Button>

      {isOpen && (
        <Card className="absolute top-12 right-0 p-4 w-80 shadow-xl border-purple-200 bg-purple-50">
          <h3 className="font-semibold text-purple-900 mb-2">{title}</h3>
          <ul className="space-y-2 text-sm text-purple-800">
            {notes.map((note, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-purple-600 font-bold mt-0.5">→</span>
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  );
}
