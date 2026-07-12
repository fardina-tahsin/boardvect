'use client';

import { Polygon } from '@/types/annotation';
import { Trash2 } from 'lucide-react';

interface ListProps { 
  polygons: Polygon[]; 
  onDelete: (id: number) => void; 
}

export default function PolygonList({ polygons, onDelete }: ListProps) {
  return (
    <div className="border border-dark-sapphire bg-glaucous-blue/40 rounded-xl p-4 flex flex-col">
      <h4 className="text-xs font-bold uppercase tracking-wider text-dark-sapphire mb-3">
        Drawn Shapes
      </h4>
      
      {polygons.length === 0 ? (
        <div className="flex flex-1 items-center justify-center border border-dashed border-dark-sapphire rounded-lg p-6 text-center text-[10px] uppercase font-bold text-dark-sapphire/70">
          No Elements
        </div>
      ) : (
        <div className="space-y-2 max-h-350px overflow-y-auto">
          {polygons.map((p, i) => (
            <div key={p.id} className="flex items-center justify-between bg-sapphire-deep border-solar-flare rounded-lg p-4.5">
              <div>
                <div className="text-sm font-bold text-solar-flare mb-2">
                  Polygon Shape #{i + 1}
                </div>

                <div className="text-xs uppercase font-bold text-glaucous-light/80">
                  {p.points.length} Vertices
                </div>
              </div>

              <button 
                onClick={() => onDelete(p.id)} 
                className="text-red-400 mb-10 cursor-pointer hover:text-red-300 transition-all">
                <Trash2 className="h-4.5 w-4.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
