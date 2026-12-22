export interface PayeerDto {
  document: string;
  name: string;
}

export interface TransferItemDto {
  value: number;
  date: string;
  currency: string;
  payeer: PayeerDto;
}

export type TransferListResponseDto = TransferItemDto[];
