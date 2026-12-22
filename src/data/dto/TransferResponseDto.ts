export type TransferStatusDto = 'success' | 'error';

export interface TransferResponseDto {
  status: TransferStatusDto;
}
