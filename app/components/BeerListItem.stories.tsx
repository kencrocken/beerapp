import type { Meta, StoryObj } from "@storybook/react";
import { BeerListItem } from "./BeerListItem";
import type { Beer } from "~/utils/sample-beers";

const beer: Beer = {
  id: "sample",
  name: "Sample IPA",
  brewery: "Example Brewing",
  style: "IPA",
  description: "Bright citrus and pine with a clean, dry finish."
};

const meta: Meta<typeof BeerListItem> = {
  title: "Lists/BeerListItem",
  component: BeerListItem
};

export default meta;

type Story = StoryObj<typeof BeerListItem>;

export const Default: Story = {
  args: {
    beer,
    isFavorite: false,
    onToggle: () => {}
  }
};

export const Favorited: Story = {
  args: {
    beer,
    isFavorite: true,
    onToggle: () => {}
  }
};
