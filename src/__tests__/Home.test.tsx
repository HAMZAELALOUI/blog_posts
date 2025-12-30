import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import Home from "../app/page";
import { fetchPosts } from "../../services/postsService";
import { useRouter } from "next/router";

// Mock services and child components
jest.mock("../../services/postsService");
jest.mock("next/router", () => ({
  useRouter: jest.fn(),
}));

jest.mock("../components/MainArticle", () => () => <div data-testid="main-article">Main Article</div>);
jest.mock("../components/FeaturedArticle", () => () => <div data-testid="featured-article">Featured Article</div>);
jest.mock("../components/LatestArticles", () => () => <div data-testid="latest-articles">Latest Articles</div>);

const mockFetchPosts = fetchPosts as jest.Mock;
const mockUseRouter = useRouter as jest.Mock;

describe("Home Component", () => {
  beforeEach(() => {
    jest.resetAllMocks();
    mockUseRouter.mockReturnValue({
      push: jest.fn(),
    });
  });

  test("renders content components when there is data", async () => {
    const mockPosts = [
      {
        _id: "1",
        title: "Test Post",
        content: "This is a test post.",
        date: new Date().toISOString(),
        image: "/test-image.jpg",
      },
    ];
    mockFetchPosts.mockResolvedValue(mockPosts);

    render(<Home />);

    await waitFor(() => {
      expect(screen.getByTestId("main-article")).toBeInTheDocument();
      expect(screen.getByTestId("featured-article")).toBeInTheDocument();
      expect(screen.getByTestId("latest-articles")).toBeInTheDocument();
      expect(
        screen.queryByText("There is no content. Create the first content.")
      ).not.toBeInTheDocument();
    });
  });

  test("renders no content message when there is no data", async () => {
    mockFetchPosts.mockResolvedValue([]);
    render(<Home />);
    await waitFor(() => {
      expect(
        screen.getByText("There is no content. Create the first content.")
      ).toBeInTheDocument();
    });
  });

  test("renders no content message on fetch error", async () => {
    mockFetchPosts.mockRejectedValue(new Error("Error fetching posts"));
    render(<Home />);
    await waitFor(() => {
      expect(
        screen.getByText("There is no content. Create the first content.")
      ).toBeInTheDocument();
    });
  });
});
