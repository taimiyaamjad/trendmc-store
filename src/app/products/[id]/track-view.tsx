'use client';

import { useEffect } from 'react';

export default function TrackView({ productName }: { productName: string }) {
  useEffect(() => {
    try {
      const history = JSON.parse(localStorage.getItem('browsingHistory') || '[]');
      const newHistory = [...new Set([productName, ...history])].slice(0, 10);
      localStorage.setItem('browsingHistory', JSON.stringify(newHistory));
    } catch (error) {
      console.error("Could not update browsing history:", error);
    }
  }, [productName]);

  return null;
}
