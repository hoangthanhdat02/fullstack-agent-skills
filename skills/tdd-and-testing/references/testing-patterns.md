# Full-Stack Testing Patterns

## 1. Arrange-Act-Assert (AAA) Structure
Keep each test focused on a single behavior with descriptive names (`should <expected outcome> when <condition>`):

```ts
describe('calculateOrderTotal', () => {
  it('should apply percentage discount before tax and floor at zero', () => {
    // Arrange
    const items = [{ unitPriceCents: 2500, quantity: 2 }];

    // Act
    const result = calculateOrderTotal(items, { discountPercent: 10, taxRate: 0.08 });

    // Assert
    expect(result.subtotalCents).toBe(5000);
    expect(result.discountCents).toBe(500);
    expect(result.taxCents).toBe(360);
    expect(result.totalCents).toBe(4860);
  });
});
```

## 2. Backend API Integration Tests
- Spin up the app instance against an isolated test database (or wrap each test in a rolled-back transaction / truncate tables between tests).
- Test both **contract** (status code, response shape, error codes) and **side effects** (DB row created/updated, audit log written).
- Always include an **authorization test** for every protected endpoint:
  - Unauthenticated -> `401`
  - Authenticated as User B accessing User A's resource -> `403` or `404` (BOLA/IDOR check)

## 3. Frontend Component Tests (Testing Library)
- Query by accessibility role first: `getByRole`, `getByLabelText`, `getByText`. Use `getByTestId` only as a last resort.
- Simulate real user interactions via `@testing-library/user-event` rather than low-level `fireEvent`.
- Intercept HTTP requests at the network layer with MSW (Mock Service Worker) instead of mocking `fetch` inline.

## 4. Playwright E2E Guidelines
- Reserve E2E for critical paths: Sign up/Login, Core CRUD flow, Checkout/Billing, Role-based access.
- Use `page.getByRole(...)` / `page.getByLabel(...)` locators.
- Seed test data via API or DB helper rather than clicking through 5 setup screens.
- Never use `page.waitForTimeout(...)`; wait for network responses or visible state assertions.
