import { setupMockApi } from "@/data/mocks";
import { AuthRepository } from "@/data/repositories/AuthRepository";
import { apiClient } from "@/data/sources/api-client";

describe("AuthRepository with mock API", () => {
  const mock = setupMockApi(apiClient, { delay: 0 });
  const repository = new AuthRepository();

  afterAll(() => mock.restore());

  it("maps the login response to a session", async () => {
    const session = await repository.login({
      email: "jesus@bancoxyz.com",
      password: "Banco123*",
    });
    expect(session.user.name).toBe("Jesús Gómez");
    expect(session.token.length).toBeGreaterThan(0);
  });

  it("rejects invalid credentials with an UNAUTHORIZED AppError", async () => {
    await expect(
      repository.login({ email: "jesus@bancoxyz.com", password: "incorrecta" }),
    ).rejects.toMatchObject({ code: "UNAUTHORIZED", status: 401 });
  });
});
