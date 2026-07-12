'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import { Point, Polygon, AnnotatedImage } from '@/types/annotation';
import { annotationService } from '@/services/annotation.service';
import PolygonList from './PolygonList';
import { ZoomIn, ZoomOut, RotateCcw, Eraser, Pen, Check, X } from 'lucide-react';

interface CanvasProps {
  image: AnnotatedImage;
  onPolygonChange: () => void;
  sliceIndex: number;
  totalSlices: number;
  onSliceChange: (idx: number) => void;
}

const MIN_SCALE = 0.5;
const MAX_SCALE = 5;
const ZOOM_STEP = 0.05;

export default function AnnotationCanvas({ image, onPolygonChange, sliceIndex, totalSlices, onSliceChange }: CanvasProps) {
  const [polygons, setPolygons] = useState<Polygon[]>(image.polygons);
  const [points, setPoints] = useState<Point[]>([]);
  const [scale, setScale] = useState(1);
  const [imgDims, setImgDims] = useState({ w: 1, h: 1 });
  const [eraser, setEraser] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setPoints([]);
    setPolygons(image.polygons);
    setScale(1);
  }, [image.id, image.polygons]);

  useEffect(() => {
    const el = containerRef.current;

    if (!el) return;

    const handler = (e: WheelEvent) => {
      e.preventDefault();
      const dir = e.deltaY > 0 ? 1 : -1;
      onSliceChange(Math.max(0, Math.min(totalSlices - 1, sliceIndex + dir)));
    };

    el.addEventListener('wheel', handler, { passive: false });
    
    return () => el.removeEventListener('wheel', handler);
  }, [sliceIndex, totalSlices, onSliceChange]);

  const saveCurrentPolygon = useCallback(async (pts: Point[]) => {
    try {
      const saved = await annotationService.savePolygon(image.id, pts);
      setPolygons(p => [...p, { id: saved.id, points: saved.points }]);
      setPoints([]);
      onPolygonChange();
    } catch {
      alert('Failed to save polygon');
    }
  }, [image.id, onPolygonChange]);

  const HIT_RADIUS = 12;

  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!imgRef.current) return;
    const r = imgRef.current.getBoundingClientRect();
    const pt = { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height };

    const clickPixel = { x: pt.x * r.width, y: pt.y * r.height };

    if (eraser) {
      const hitIndex = points.findIndex(p => {
        const dx = (p.x * r.width - clickPixel.x);
        const dy = (p.y * r.height - clickPixel.y);
        return Math.hypot(dx, dy) < HIT_RADIUS;
      });
      if (hitIndex !== -1) {
        setPoints(p => p.filter((_, i) => i !== hitIndex));
      }
      return;
    }

    if (points.length >= 3) {
      const firstPixel = { x: points[0].x * r.width, y: points[0].y * r.height };
      if (Math.hypot(clickPixel.x - firstPixel.x, clickPixel.y - firstPixel.y) < 15) {
        saveCurrentPolygon([...points]);
        return;
      }
    }
    setPoints(p => [...p, pt]);
  };

  const handleDoubleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (points.length >= 3) saveCurrentPolygon([...points]);
  };

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Backspace' && points.length > 0) {
        setPoints(p => p.slice(0, -1));
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [points.length]);

  const bakeGeometry = () => {
    if (points.length < 3) return;
    saveCurrentPolygon(points);
  };

  const handleDelete = async (polygonId: number) => {
    try {
      await annotationService.deletePolygon(polygonId);
      setPolygons(p => p.filter(poly => poly.id !== polygonId));
      onPolygonChange();
    } catch {
      alert('Failed to delete polygon');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
      <div className="lg:col-span-3 flex flex-col border border-dark-sapphire bg-glaucous-blue/70 rounded-xl p-4 min-h-112">
        <div className="flex items-center justify-end gap-4 mb-2">
          <button onClick={() => setScale(s => Math.min(MAX_SCALE, +(s + ZOOM_STEP).toFixed(2)))} className="text-dark-sapphire hover:text-solar-flare transition-all cursor-pointer p-1.5"><ZoomIn className="h-7 w-7" /></button>
          <span className="text-xs font-bold text-dark-sapphire w-14 text-center">{Math.round(scale * 100)}%</span>
          <button onClick={() => setScale(s => Math.max(MIN_SCALE, +(s - ZOOM_STEP).toFixed(2)))} className="text-dark-sapphire hover:text-solar-flare transition-all cursor-pointer p-1.5"><ZoomOut className="h-7 w-7" /></button>
          <button onClick={() => setScale(1)} className="text-dark-sapphire hover:text-solar-flare transition-all cursor-pointer p-1.5"><RotateCcw className="h-7 w-7" /></button>
        </div>

        <div
          ref={containerRef}
          className="relative flex items-center justify-center flex-1 overflow-hidden rounded-lg"
        >
          <div
            style={{ transform: `scale(${scale})`, transformOrigin: 'center center' }}
            className={`relative select-none ${eraser ? 'cursor-cell' : 'cursor-crosshair'}`}
            onClick={handleCanvasClick}
            onDoubleClick={handleDoubleClick}
          >
            <img
              ref={imgRef}
              src={image.image}
              alt="Image"
              className="max-h-[65vh] object-contain pointer-events-none border border-dark-sapphire rounded"
              draggable={false}
              onLoad={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                setImgDims({ w: r.width, h: r.height });
              }}
            />
            
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox={`0 0 ${imgDims.w} ${imgDims.h}`}>
              {polygons.map(p => (
                <g key={p.id}>
                  <polygon points={p.points.map(pt => `${pt.x * imgDims.w},${pt.y * imgDims.h}`).join(' ')} fill="rgba(239,68,68,0.2)" stroke="rgb(239,68,68)" strokeWidth={1.5} />
                  {p.points.map((pt, i) => (
                    <circle key={i} cx={pt.x * imgDims.w} cy={pt.y * imgDims.h} r="3.5" fill="#fbbf24" stroke="#041130" strokeWidth={1} />
                  ))}
                </g>
              ))}

              {points.length > 0 && (
              <polyline points={points.map(pt => `${pt.x * imgDims.w},${pt.y * imgDims.h}`).join(' ')} fill="rgba(239,68,68,0.2)" stroke="rgb(239,68,68)" strokeWidth={1.5} strokeDasharray="4" />
            )}

            {points.map((pt, i) => (
              <circle key={i} cx={pt.x * imgDims.w} cy={pt.y * imgDims.h} r="3.5" fill="#fbbf24" stroke="#041130" strokeWidth={1} />
              ))}
            </svg>
          </div>
        </div>

        <div className="flex items-center gap-3 mt-2 bg-sapphire-deep/60 rounded-lg border border-dark-sapphire px-3 py-1.5">
          <span className="text-[10px] font-bold text-solar-flare shrink-0">Slice {sliceIndex + 1}/{totalSlices}</span>
          <input
            type="range"
            min={0}
            max={totalSlices - 1}
            value={sliceIndex}
            onChange={e => onSliceChange(Number(e.target.value))}
            className="w-full h-1 rounded-full appearance-none cursor-pointer bg-dark-sapphire accent-solar-flare 
                      [&::-webkit-slider-thumb]:appearance-none 
                      [&::-webkit-slider-thumb]:h-3.5 
                      [&::-webkit-slider-thumb]:w-3.5 
                      [&::-webkit-slider-thumb]:rounded-full 
                      [&::-webkit-slider-thumb]:bg-solar-flare 
                      [&::-webkit-slider-thumb]:shadow-md"
          />
        </div>

        <div className="flex items-center justify-center gap-4 mt-2 bg-dark-sapphire/80 border border-dark-sapphire px-4 py-1.5 rounded-xl">
          <span className="text-[10px] font-bold uppercase text-solar-flare">Nodes: {points.length}</span>
          <div className="h-5 w-px bg-solar-flare" />

          <button onClick={bakeGeometry} disabled={points.length < 3} className="transition-all cursor-pointer p-1.5 disabled:opacity-50 disabled:cursor-default text-emerald-400" title="Bake shape"><Check className="h-8 w-8" /></button>
          <div className="h-5 w-px bg-solar-flare" />

          <button onClick={() => setEraser(false)} className={`transition-all cursor-pointer p-1.5 ${!eraser ? 'text-emerald-400' : 'text-glaucous-light hover:text-solar-flare'}`} title="Draw points"><Pen className="h-7 w-7" /></button>
          <button onClick={() => setEraser(true)} className={`transition-all cursor-pointer p-1.5 ${eraser ? 'text-red-400' : 'text-glaucous-light hover:text-solar-flare'}`} title="Erase points"><Eraser className="h-7 w-7" /></button>
          <div className="h-5 w-px bg-solar-flare" />

          <button onClick={() => setPoints([])} className="transition-all cursor-pointer p-1.5 text-red-400 hover:text-red-300" title="Reset points"><X className="h-7 w-7" /></button>
        </div>
      </div>
      <PolygonList polygons={polygons} onDelete={handleDelete} />
    </div>
  );
}
