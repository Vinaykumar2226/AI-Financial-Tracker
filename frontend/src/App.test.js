/* eslint-disable import/first */
jest.mock("./api", () => ({
  __esModule: true,
  default: {
    get: jest.fn(() =>
      Promise.resolve({ data: { transactions: [] } })
    ),
  },
}));
/* eslint-enable import/first */

import { render, screen, waitFor } from "@testing-library/react";
import App from "./App";
import API from "./api";

test("renders app title", async () => {
  render(<App />);
  expect(
    screen.getByRole("heading", { name: /AI Finance Tracker/i })
  ).toBeInTheDocument();
  await waitFor(() => expect(API.get).toHaveBeenCalledWith("/transactions"));
});
