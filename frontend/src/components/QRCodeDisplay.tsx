'use client';

import { QRCodeSVG } from 'qrcode.react';
import { useState } from 'react';
import { Download, Copy, Check, AlertCircle } from 'lucide-react';

interface QRCodeDisplayProps {
  eventCode: string;
  eventName: string;
  size?: number;
}

export default function QRCodeDisplay({ eventCode, eventName, size = 200 }: QRCodeDisplayProps) {
  const eventUrl = `${typeof window !== 'undefined' ? window.location.origin : ''}/event/${eventCode}`;
  const [copyMessage, setCopyMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const showCopyMessage = (text: string, type: 'success' | 'error', duration: number = 3000) => {
    setCopyMessage({ text, type });
    setTimeout(() => setCopyMessage(null), duration);
  };

  const downloadQRCode = () => {
    const svg = document.getElementById('event-qr-code');
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.onload = () => {
      canvas.width = size * 2;
      canvas.height = size * 2;
      if (ctx) {
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, size * 2, size * 2);

        const link = document.createElement('a');
        link.download = `${eventName.replace(/\s+/g, '-')}-qr-code.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
      }
    };

    img.src = 'data:image/svg+xml;base64,' + btoa(svgData);
  };

  const copyLink = async () => {
    const successMsg = 'Link copied to clipboard!';
    const errorMsg = `Failed to copy link. Please copy it manually: ${eventUrl}`;

    try {
      await navigator.clipboard.writeText(eventUrl);
      showCopyMessage(successMsg, 'success');
    } catch (error) {
      console.error('Failed to copy link using navigator.clipboard:', error);
      showCopyMessage(errorMsg, 'error', 5000);
      // Fallback for older browsers
      try {
        const textArea = document.createElement('textarea');
        textArea.value = eventUrl;
        document.body.appendChild(textArea);
        textArea.select();
        const success = document.execCommand('copy');
        document.body.removeChild(textArea);

        if (success) {
          showCopyMessage(successMsg, 'success');
        } else {
          showCopyMessage(errorMsg, 'error', 5000);
        }
      } catch (fallbackError) {
        console.error('Fallback clipboard copy failed:', fallbackError);
        showCopyMessage(errorMsg, 'error', 5000);
      }
    }
  };

  return (
    <div className="text-center">
      {/* QR Code */}
      <div className="inline-block p-6 bg-white rounded-xl shadow-sm border border-border mb-6">
        <QRCodeSVG
          id="event-qr-code"
          value={eventUrl}
          size={size}
          level="H"
          includeMargin={false}
          bgColor="white"
          fgColor="#000000"
        />
      </div>

      {/* Event Code */}
      <div className="flex flex-col items-center gap-2 mb-6">
        <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Event Code</span>
        <div className="inline-flex items-center px-6 py-3 bg-secondary rounded-lg border border-input font-mono text-2xl font-bold tracking-widest text-foreground">
          {eventCode}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap justify-center gap-3">
        <button
          onClick={downloadQRCode}
          className="inline-flex items-center justify-center h-10 px-4 py-2 rounded-md border border-input bg-background hover:bg-accent hover:text-accent-foreground font-medium text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Download className="mr-2 h-4 w-4" />
          Download QR
        </button>

        <button
          onClick={copyLink}
          className="inline-flex items-center justify-center h-10 px-4 py-2 rounded-md border border-input bg-background hover:bg-accent hover:text-accent-foreground font-medium text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Copy className="mr-2 h-4 w-4" />
          Copy Link
        </button>
      </div>

      {/* URL Display */}
      <p className="mt-4 text-xs text-muted-foreground break-all max-w-sm mx-auto">
        {eventUrl}
      </p>

      {/* Copy message notification */}
      {copyMessage && (
        <div className={`mt-4 px-4 py-2 text-sm rounded-md inline-flex items-center gap-2 animate-in fade-in slide-in-from-bottom-1 ${copyMessage.type === 'success'
            ? 'text-green-600 bg-green-50 border border-green-200 dark:bg-green-900/20 dark:border-green-900/30 dark:text-green-400'
            : 'text-destructive bg-destructive/10 border border-destructive/20'
          }`}>
          {copyMessage.type === 'success' ? <Check className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
          {copyMessage.text}
        </div>
      )}
    </div>
  );
}
