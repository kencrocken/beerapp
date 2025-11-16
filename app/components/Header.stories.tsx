import type { Meta, StoryObj } from "@storybook/react";
import { MemoryRouter } from "react-router";
import { Header } from "./Header";

const meta: Meta<typeof Header> = {
  title: "Layout/Header",
  component: Header,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    )
  ]
};

export default meta;

type Story = StoryObj<typeof Header>;

export const Guest: Story = {
  args: { userEmail: null }
};

export const Authenticated: Story = {
  args: { userEmail: "hophead@example.com" }
};
