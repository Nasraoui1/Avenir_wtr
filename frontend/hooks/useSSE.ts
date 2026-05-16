'use client';

import { useEffect, useState } from 'react';

export const useSSE = <T>(url: string) => {
  const [data, setData] = useState<T | null>(null);

  useEffect(() => {
    if (!url) return;
    const eventSource = new EventSource(url);

    eventSource.onmessage = (event) => {
      const parsedData = JSON.parse(event.data);
      setData(parsedData);
    };

    eventSource.onerror = (err) => {
      console.error('SSE Error:', err);
      eventSource.close();
    };

    return () => {
      eventSource.close();
    };
  }, [url]);

  return data;
};


