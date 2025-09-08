'use client';

import React, { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { WalletConnect } from '@/components/wallet/WalletConnect';
import { useX402Payment, type PaymentRequest } from '@/lib/hooks/useX402Payment';
import { CreditCard, CheckCircle, AlertCircle, ExternalLink } from 'lucide-react';

interface X402PaymentFlowProps {
  amount: string; // Amount in USDC
  recipient: string; // Recipient address
  description: string;
  onPaymentSuccess: (transactionHash: string) => void;
  onPaymentError: (error: string) => void;
}

export function X402PaymentFlow({
  amount,
  recipient,
  description,
  onPaymentSuccess,
  onPaymentError
}: X402PaymentFlowProps) {
  const [isWalletConnected, setIsWalletConnected] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'processing' | 'success' | 'error'>('idle');
  const [transactionHash, setTransactionHash] = useState<string>('');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const { processPayment, isProcessing } = useX402Payment();

  const handlePayment = async () => {
    if (!isWalletConnected) {
      setErrorMessage('Please connect your wallet first');
      setPaymentStatus('error');
      return;
    }

    setPaymentStatus('processing');
    setErrorMessage('');

    const paymentRequest: PaymentRequest = {
      amount,
      recipient,
      description
    };

    try {
      const result = await processPayment(paymentRequest);

      if (result.success && result.transactionHash) {
        setTransactionHash(result.transactionHash);
        setPaymentStatus('success');
        onPaymentSuccess(result.transactionHash);
      } else {
        setErrorMessage(result.error || 'Payment failed');
        setPaymentStatus('error');
        onPaymentError(result.error || 'Payment failed');
      }
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : 'Payment failed';
      setErrorMessage(errorMsg);
      setPaymentStatus('error');
      onPaymentError(errorMsg);
    }
  };

  const resetPayment = () => {
    setPaymentStatus('idle');
    setTransactionHash('');
    setErrorMessage('');
  };

  return (
    <Card variant="elevated" className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-text-primary mb-2">
          Payment Required
        </h3>
        <p className="text-text-secondary">
          Complete payment to deploy your token contract using x402 protocol
        </p>
      </div>

      {/* Payment Details */}
      <div className="p-4 bg-bg/50 rounded-lg border border-gray-700">
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-sm text-text-secondary">Amount:</span>
            <span className="text-sm font-medium text-text-primary">{amount} USDC</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-text-secondary">Network:</span>
            <span className="text-sm font-medium text-text-primary">Base</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-text-secondary">Protocol:</span>
            <span className="text-sm font-medium text-text-primary">x402</span>
          </div>
          <div className="flex justify-between">
            <span className="text-sm text-text-secondary">Description:</span>
            <span className="text-sm font-medium text-text-primary">{description}</span>
          </div>
        </div>
      </div>

      {/* Wallet Connection */}
      <WalletConnect onConnectionChange={setIsWalletConnected} />

      {/* Payment Status */}
      {paymentStatus === 'success' && (
        <div className="flex items-center gap-3 p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
          <CheckCircle className="w-5 h-5 text-green-400" />
          <div className="flex-1">
            <p className="text-sm font-medium text-green-400">Payment Successful!</p>
            <p className="text-xs text-text-secondary">
              Transaction: {transactionHash.slice(0, 10)}...{transactionHash.slice(-8)}
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => window.open(`https://basescan.org/tx/${transactionHash}`, '_blank')}
          >
            <ExternalLink className="w-4 h-4" />
          </Button>
        </div>
      )}

      {paymentStatus === 'error' && (
        <div className="flex items-center gap-3 p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
          <AlertCircle className="w-5 h-5 text-red-400" />
          <div className="flex-1">
            <p className="text-sm font-medium text-red-400">Payment Failed</p>
            <p className="text-xs text-text-secondary">{errorMessage}</p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={resetPayment}
          >
            Retry
          </Button>
        </div>
      )}

      {/* Payment Button */}
      {paymentStatus !== 'success' && (
        <Button
          variant="primary"
          onClick={handlePayment}
          loading={isProcessing || paymentStatus === 'processing'}
          disabled={!isWalletConnected}
          className="w-full"
        >
          <CreditCard className="w-4 h-4 mr-2" />
          {paymentStatus === 'processing' ? 'Processing Payment...' : `Pay ${amount} USDC`}
        </Button>
      )}

      {/* x402 Info */}
      <div className="text-xs text-text-secondary text-center">
        <p>Powered by x402 protocol - Instant USDC payments on Base</p>
        <p>No fees • 2 second settlement • $0.001 minimum payment</p>
      </div>
    </Card>
  );
}
