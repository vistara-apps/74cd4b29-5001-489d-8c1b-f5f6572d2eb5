'use client';

import { useState, useCallback } from 'react';
import { Toast, ToastType } from '@/components/ui/Toast';

export function useToast() {
  const [toasts, setToasts] = useState<Toast[]>([]);
  
  const addToast = useCallback((
    type: ToastType,
    title: string,
    description?: string,
    duration: number = 5000,
    action?: { label: string; onClick: () => void }
  ) => {
    const id = Math.random().toString(36).substr(2, 9);
    const toast: Toast = {
      id,
      type,
      title,
      description,
      duration,
      action,
    };
    
    setToasts(prev => [...prev, toast]);
    
    return id;
  }, []);
  
  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  }, []);
  
  const clearAllToasts = useCallback(() => {
    setToasts([]);
  }, []);
  
  // Convenience methods
  const success = useCallback((title: string, description?: string, duration?: number) => {
    return addToast('success', title, description, duration);
  }, [addToast]);
  
  const error = useCallback((title: string, description?: string, duration?: number) => {
    return addToast('error', title, description, duration || 7000); // Errors stay longer
  }, [addToast]);
  
  const warning = useCallback((title: string, description?: string, duration?: number) => {
    return addToast('warning', title, description, duration);
  }, [addToast]);
  
  const info = useCallback((title: string, description?: string, duration?: number) => {
    return addToast('info', title, description, duration);
  }, [addToast]);
  
  const promise = useCallback(<T>(
    promise: Promise<T>,
    {
      loading,
      success: successMessage,
      error: errorMessage,
    }: {
      loading: string;
      success: string | ((data: T) => string);
      error: string | ((error: any) => string);
    }
  ) => {
    const loadingToastId = addToast('info', loading, undefined, 0); // 0 duration means it won't auto-dismiss
    
    return promise
      .then((data) => {
        removeToast(loadingToastId);
        const message = typeof successMessage === 'function' ? successMessage(data) : successMessage;
        success(message);
        return data;
      })
      .catch((err) => {
        removeToast(loadingToastId);
        const message = typeof errorMessage === 'function' ? errorMessage(err) : errorMessage;
        error(message);
        throw err;
      });
  }, [addToast, removeToast, success, error]);
  
  return {
    toasts,
    addToast,
    removeToast,
    clearAllToasts,
    success,
    error,
    warning,
    info,
    promise,
  };
}
