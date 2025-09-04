import { useState, useEffect, useCallback } from 'react';

interface UseInfiniteScrollProps<T> {
  fetchData: (offset: number, limit: number) => Promise<T[]>;
  initialLimit?: number;
}

interface UseInfiniteScrollReturn<T> {
  items: T[];
  loading: boolean;
  hasNextPage: boolean;
  loadMoreItems: () => Promise<void>;
  isItemLoaded: (index: number) => boolean;
}

export function useInfiniteScroll<T>({
  fetchData,
  initialLimit = 50
}: UseInfiniteScrollProps<T>): UseInfiniteScrollReturn<T> {
  const [items, setItems] = useState<T[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasNextPage, setHasNextPage] = useState(true);
  const [offset, setOffset] = useState(0);

  const loadMoreItems = useCallback(async () => {
    if (loading || !hasNextPage) return;
    
    setLoading(true);
    try {
      const newItems = await fetchData(offset, initialLimit);
      
      if (newItems.length === 0) {
        setHasNextPage(false);
      } else {
        setItems(prev => [...prev, ...newItems]);
        setOffset(prev => prev + newItems.length);
        setHasNextPage(newItems.length === initialLimit);
      }
    } catch (error) {
      console.error('Error loading items:', error);
    } finally {
      setLoading(false);
    }
  }, [fetchData, initialLimit, loading, hasNextPage, offset]);

  const isItemLoaded = useCallback((index: number) => {
    return !!items[index];
  }, [items]);

  useEffect(() => {
    loadMoreItems();
  }, []); // Only load initial items

  return {
    items,
    loading,
    hasNextPage,
    loadMoreItems,
    isItemLoaded
  };
}