import type { AccountBalance } from '@/domain/entities/AccountBalance';

export interface BalanceCardProps {
  balance?: AccountBalance;
  isLoading: boolean;
  isError: boolean;
  hidden: boolean;
  onToggleHidden: () => void;
  onRetry: () => void;
}
