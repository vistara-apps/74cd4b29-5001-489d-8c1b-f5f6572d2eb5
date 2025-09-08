'use client';

import { useState, useCallback } from 'react';
import { useWalletClient } from 'wagmi';
import { base } from 'wagmi/chains';
import { createX402Client } from 'x402';

export interface PaymentRequest {
  amount: string; // Amount in USDC (e.g., "0.01")
  recipient: string; // Recipient address
  description?: string;
}

export interface PaymentResult {
  success: boolean;
  transactionHash?: string;
  error?: string;
}

export function useX402Payment() {
  const [isProcessing, setIsProcessing] = useState(false);
  const { data: walletClient } = useWalletClient();

  const processPayment = useCallback(async (
    request: PaymentRequest
  ): Promise<PaymentResult> => {
    if (!walletClient) {
      return {
        success: false,
        error: 'Wallet not connected'
      };
    }

    setIsProcessing(true);

    try {
      // Create x402 client with wallet
      const x402Client = createX402Client({
        walletClient,
        chain: base,
        // Use Coinbase's facilitator for Base network
        facilitatorUrl: 'https://x402.coinbase.com'
      });

      // Create payment payload
      const paymentPayload = await x402Client.createPayment({
        amount: request.amount,
        token: 'USDC', // Use USDC on Base
        recipient: request.recipient,
        description: request.description || 'TokenForge payment'
      });

      // Execute the payment
      const result = await x402Client.executePayment(paymentPayload);

      return {
        success: true,
        transactionHash: result.transactionHash
      };

    } catch (error) {
      console.error('Payment failed:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Payment failed'
      };
    } finally {
      setIsProcessing(false);
    }
  }, [walletClient]);

  const makeX402Request = useCallback(async (
    url: string,
    options: RequestInit = {}
  ): Promise<Response> => {
    if (!walletClient) {
      throw new Error('Wallet not connected');
    }

    // Create x402 client
    const x402Client = createX402Client({
      walletClient,
      chain: base,
      facilitatorUrl: 'https://x402.coinbase.com'
    });

    // Make the request with x402 payment handling
    return x402Client.fetch(url, options);
  }, [walletClient]);

  return {
    processPayment,
    makeX402Request,
    isProcessing,
    isWalletConnected: !!walletClient
  };
}
