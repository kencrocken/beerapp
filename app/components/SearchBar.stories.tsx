import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";
import { SearchBar } from "./SearchBar";

const meta: Meta<typeof SearchBar> = {
  title: "Forms/SearchBar",
  component: SearchBar
};

export default meta;

type Story = StoryObj<typeof SearchBar>;

export const Default: Story = {
  render: () => {
    const [query, setQuery] = useState("");
    return (
      <div className="max-w-2xl">
        <SearchBar
          defaultQuery={query}
          onSubmit={(values) => setQuery(values.query)}
        />
        <p className="mt-3 text-sm text-gray-600">Current query: {query || "(empty)"}</p>
      </div>
    );
  }
};
