import { type ReactNode } from "react";
import { cn } from "@/shared/utils";
import type { FontWeightClass, TypographyTokens } from "@/tokens/types";

export type HeadlineVariant = keyof TypographyTokens["textStyles"]["headings"];

export type HeadlineProps = {
  children: ReactNode | string | null;
  className?: string;
  variant?: HeadlineVariant;
  weight?: FontWeightClass;
  onClick?: () => void;
};

const headlineClasses: Record<string, string> = {
  h1: "text-h1",
  h2: "text-h2",
  h3: "text-h3",
  h4: "text-h4",
  h5: "text-h5",
  h6: "text-h6",
};

export const Headline: React.FC<HeadlineProps> = ({
  children,
  className = "",
  variant = "h1",
  weight = "font-regular",
  ...props
}) => {
  const Component: keyof React.JSX.IntrinsicElements = variant;

  return (
    <Component
      {...props}
      className={cn(headlineClasses[variant], weight, className)}
    >
      {children}
    </Component>
  );
};
