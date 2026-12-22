import { create, isAxiosError, type AxiosInstance } from "axios";

import { API_ENDPOINTS } from "@/core/config/api";
import type { BalanceResponseDto } from "@/data/dto/BalanceResponseDto";
import type { LoginResponseDto } from "@/data/dto/LoginResponseDto";
import type { TransferListResponseDto } from "@/data/dto/TransferListResponseDto";
import { setupMockApi } from "@/data/mocks";
import { MOCK_EXPIRED_TOKEN } from "@/data/mocks/mock-data";
import { toIsoDate } from "@/data/mocks/mock-utils";

const VALID_CREDENTIALS = {
  email: "jesus@bancoxyz.com",
  password: "Banco123*",
};

const addDays = (days: number): string => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return toIsoDate(date);
};

const statusOf = async (
  request: Promise<unknown>,
): Promise<number | undefined> => {
  try {
    await request;
    return 200;
  } catch (error) {
    return isAxiosError(error) ? error.response?.status : undefined;
  }
};

describe("mock API", () => {
  let client: AxiosInstance;

  const login = async () => {
    const { data } = await client.post<LoginResponseDto>(
      API_ENDPOINTS.login,
      VALID_CREDENTIALS,
    );
    return { headers: { Authorization: `Bearer ${data.token}` } };
  };

  beforeEach(() => {
    client = create();
    setupMockApi(client, { delay: 0 });
  });

  describe("POST /login", () => {
    it("returns token and user for valid credentials", async () => {
      const { status, data } = await client.post<LoginResponseDto>(
        API_ENDPOINTS.login,
        VALID_CREDENTIALS,
      );
      expect(status).toBe(200);
      expect(data.token).toEqual(expect.any(String));
      expect(data.user).toEqual({
        id: 1,
        name: "Jesús Gómez",
        email: "jesus@bancoxyz.com",
      });
    });

    it("returns 401 for invalid credentials", async () => {
      const request = client.post(API_ENDPOINTS.login, {
        ...VALID_CREDENTIALS,
        password: "wrong",
      });
      await expect(statusOf(request)).resolves.toBe(401);
    });
  });

  describe("GET /balance", () => {
    it("returns the balance for an authenticated user", async () => {
      const { data } = await client.get<BalanceResponseDto>(
        API_ENDPOINTS.balance,
        await login(),
      );
      expect(data).toEqual({ currency: "COP", accountBalance: 4850000 });
    });

    it("returns 401 without token", async () => {
      await expect(statusOf(client.get(API_ENDPOINTS.balance))).resolves.toBe(
        401,
      );
    });

    it("returns 401 for an expired token", async () => {
      const request = client.get(API_ENDPOINTS.balance, {
        headers: { Authorization: `Bearer ${MOCK_EXPIRED_TOKEN}` },
      });
      await expect(statusOf(request)).resolves.toBe(401);
    });
  });

  describe("POST /transfer", () => {
    const transfer = (overrides: Record<string, unknown> = {}) => ({
      value: 100000,
      currency: "COP",
      payeerDocument: "1020304050",
      transferDate: addDays(0),
      ...overrides,
    });

    it("registers an immediate transfer and debits the balance", async () => {
      const config = await login();
      const { data } = await client.post(
        API_ENDPOINTS.transfer,
        transfer(),
        config,
      );
      expect(data).toEqual({ status: "success" });

      const balance = await client.get<BalanceResponseDto>(
        API_ENDPOINTS.balance,
        config,
      );
      expect(balance.data.accountBalance).toBe(4750000);

      const list = await client.get<TransferListResponseDto>(
        API_ENDPOINTS.transferList,
        config,
      );
      expect(list.data[0]).toEqual({
        value: 100000,
        date: addDays(0),
        currency: "COP",
        payeer: { document: "1020304050", name: "Carlos Ramírez" },
      });
    });

    it("schedules a future transfer without debiting the balance", async () => {
      const config = await login();
      await client.post(
        API_ENDPOINTS.transfer,
        transfer({ transferDate: addDays(5) }),
        config,
      );

      const balance = await client.get<BalanceResponseDto>(
        API_ENDPOINTS.balance,
        config,
      );
      expect(balance.data.accountBalance).toBe(4850000);
    });

    it.each([
      ["a non positive value", { value: 0 }],
      ["a past date", { transferDate: addDays(-1) }],
      ["an invalid date format", { transferDate: "22/12/2026" }],
      ["an invalid document", { payeerDocument: "abc" }],
      ["a currency other than COP", { currency: "USD" }],
      ["a short document", { payeerDocument: "12345" }],
      ["insufficient funds", { value: 99999999 }],
    ])("returns 400 for %s", async (_, overrides) => {
      const config = await login();
      const request = client.post(
        API_ENDPOINTS.transfer,
        transfer(overrides),
        config,
      );
      await expect(statusOf(request)).resolves.toBe(400);
    });

    it("returns 401 without token", async () => {
      await expect(
        statusOf(client.post(API_ENDPOINTS.transfer, transfer())),
      ).resolves.toBe(401);
    });
  });

  describe("GET /transferlist", () => {
    it("returns the transfers of the authenticated user", async () => {
      const { data } = await client.get<TransferListResponseDto>(
        API_ENDPOINTS.transferList,
        await login(),
      );
      expect(data.length).toBeGreaterThan(0);
      data.forEach((item) => {
        expect(item).toEqual({
          value: expect.any(Number),
          date: expect.stringMatching(/^\d{4}-\d{2}-\d{2}$/),
          currency: expect.any(String),
          payeer: { document: expect.any(String), name: expect.any(String) },
        });
      });
    });

    it("returns 401 without token", async () => {
      await expect(
        statusOf(client.get(API_ENDPOINTS.transferList)),
      ).resolves.toBe(401);
    });
  });
});
