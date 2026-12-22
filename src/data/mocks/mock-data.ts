import type {
    PayeerDto,
    TransferItemDto,
} from "@/data/dto/TransferListResponseDto";

export interface MockUser {
  id: number;
  name: string;
  email: string;
  password: string;
  token: string;
  currency: string;
  accountBalance: number;
  transfers: TransferItemDto[];
}

export const MOCK_EXPIRED_TOKEN = "mock-token-expired";

export const MOCK_PAYEERS: PayeerDto[] = [
  { document: "1020304050", name: "Carlos Ramírez" },
  { document: "52123456", name: "María Fernanda López" },
  { document: "79876543", name: "Andrés Torres" },
  { document: "1098765432", name: "Valentina Ríos" },
  { document: "900123456", name: "Servicios Públicos S.A." },
];

const [carlos, maria, andres, valentina, servicios] = MOCK_PAYEERS;

export const createMockUsers = (): MockUser[] => [
  {
    id: 1,
    name: "Jesús Gómez",
    email: "jesus@bancoxyz.com",
    password: "Banco123*",
    token: "mock-token-1",
    currency: "COP",
    accountBalance: 4850000,
    transfers: [
      { value: 250000, date: "2026-12-20", currency: "COP", payeer: carlos },
      { value: 1200000, date: "2026-12-15", currency: "COP", payeer: maria },
      { value: 89900, date: "2026-12-10", currency: "COP", payeer: servicios },
      { value: 430000, date: "2026-11-28", currency: "COP", payeer: andres },
      { value: 75000, date: "2026-11-15", currency: "COP", payeer: valentina },
      { value: 2000000, date: "2026-10-30", currency: "COP", payeer: maria },
      { value: 156500, date: "2026-10-12", currency: "COP", payeer: servicios },
    ],
  },
  {
    id: 2,
    name: "Arturo Pérez",
    email: "arturo@bancoxyz.com",
    password: "Banco123*",
    token: "mock-token-2",
    currency: "COP",
    accountBalance: 0,
    transfers: [],
  },
  {
    id: 3,
    name: "Sesión Expirada",
    email: "expirada@bancoxyz.com",
    password: "Banco123*",
    token: MOCK_EXPIRED_TOKEN,
    currency: "COP",
    accountBalance: 0,
    transfers: [],
  },
];
