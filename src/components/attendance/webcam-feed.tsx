'use client';

import { useRef, useEffect, useState, useCallback } from 'react';
import { handleRecognition } from '@/app/actions';
import type { Person } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Video } from 'lucide-react';

interface WebcamFeedProps {
  knownPeople: Person[];
  onAttendanceMarked: (name: string) => void;
  isRecognizing: boolean;
  setIsRecognizing: (isRecognizing: boolean) => void;
}

const RECOGNITION_INTERVAL = 3000; // ms

export default function WebcamFeed({
  knownPeople,
  onAttendanceMarked,
  isRecognizing,
  setIsRecognizing,
}: WebcamFeedProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [lastRecognizedName, setLastRecognizedName] = useState<string | null>(null);
  const [webcamError, setWebcamError] = useState<string | null>(null);
  const [isWebcamLoading, setIsWebcamLoading] = useState(true);

  useEffect(() => {
    async function setupWebcam() {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.onloadedmetadata = () => {
             setIsWebcamLoading(false);
          };
        }
      } catch (err) {
        console.error('Error accessing webcam:', err);
        setWebcamError('Could not access webcam. Please grant permission and refresh.');
        setIsWebcamLoading(false);
      }
    }

    setupWebcam();

    return () => {
      if (videoRef.current?.srcObject) {
        const stream = videoRef.current.srcObject as MediaStream;
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const captureAndRecognize = useCallback(async () => {
    if (isRecognizing || !videoRef.current || !canvasRef.current || videoRef.current.paused || videoRef.current.ended) {
      return;
    }

    setIsRecognizing(true);
    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext('2d');
    if (context) {
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      const photoDataUri = canvas.toDataURL('image/jpeg');

      try {
        const recognizedName = await handleRecognition(photoDataUri, knownPeople);
        if (recognizedName && recognizedName !== lastRecognizedName) {
          onAttendanceMarked(recognizedName);
          setLastRecognizedName(recognizedName);
          // Prevent re-logging the same person immediately
          setTimeout(() => setLastRecognizedName(null), 10000); 
        }
      } catch (error) {
        console.error('Recognition failed:', error);
      } finally {
        setIsRecognizing(false);
      }
    } else {
        setIsRecognizing(false);
    }
  }, [isRecognizing, knownPeople, onAttendanceMarked, setIsRecognizing, lastRecognizedName]);

  useEffect(() => {
    const intervalId = setInterval(() => {
      captureAndRecognize();
    }, RECOGNITION_INTERVAL);

    return () => clearInterval(intervalId);
  }, [captureAndRecognize]);
  
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <Video />
            Live Proctoring
        </CardTitle>
        <CardDescription>The system is actively scanning for faces.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative aspect-video w-full overflow-hidden rounded-lg border bg-muted">
            {isWebcamLoading && <Skeleton className="h-full w-full" />}
            {webcamError && (
                <div className="absolute inset-0 flex items-center justify-center bg-destructive/10 text-destructive text-center p-4">
                <p>{webcamError}</p>
                </div>
            )}
            <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className={`h-full w-full object-cover transition-opacity duration-500 ${isWebcamLoading || webcamError ? 'opacity-0' : 'opacity-100'}`}
            />
            {isRecognizing && (
                <div className="absolute bottom-2 left-2 right-2 rounded-md bg-primary/80 text-primary-foreground text-sm p-2 text-center animate-pulse">
                Scanning...
                </div>
            )}
        </div>
        <canvas ref={canvasRef} className="hidden" />
      </CardContent>
    </Card>
  );
}
