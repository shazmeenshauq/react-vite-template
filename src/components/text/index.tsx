import React from 'react';

type TextVariant =
  | 'h1_large'
  | 'h1'
  | 'h1_md'
  | 'h1_md_bold'
  | 'h2'
  | 'h3'
  | 'h3_black'
  | 'h4'
  | 'body'
  | 'body_sm'
  | 'secondaryText'
  | 'caption'
  | 'label'
  | 'error'
  | 'subHeading'
  | 'sh1_large'
  | 'sh1'
  | 'sh2'
  | 'sh3'
  | 'hightlightedText'
  | 'userId'
  | 'inputLabel';

type TextElement = 'span' | 'p' | 'div' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'label';

// Text component with Tailwind CSS variants
const variantClasses: Record<TextVariant, string> = {
  h1_large: 'text-[32px] font-bold leading-[40px] text-[var(--foreground)]',
  h1: 'text-2xl font-bold leading-8 text-[var(--foreground)]',
  h1_md: 'text-xl font-normal leading-7 text-[var(--foreground)]',
  h1_md_bold: 'text-xl font-bold leading-7 text-[var(--foreground)]',
  h2: 'text-lg font-semibold leading-6 text-[var(--foreground)]',
  h3: 'text-base font-medium leading-6 text-[var(--foreground)]',
  h3_black: 'text-sm font-bold leading-[18px] text-[var(--foreground)]',
  h4: 'text-xs font-bold leading-[15.6px] text-[var(--foreground)]',
  body: 'text-base font-normal leading-6 text-[var(--foreground)]',
  body_sm: 'text-sm font-normal leading-5 text-[var(--foreground)]',
  secondaryText:
    'text-sm font-medium leading-[22px] text-[var(--muted-foreground)]',
  caption: 'text-xs font-normal leading-4 text-[var(--muted-foreground)]',
  label: 'text-[10px] font-bold leading-4 text-[var(--muted-foreground)]',
  error:
    'text-[10px] text-red-500 absolute right-[10px] bottom-[-20px] m-0 p-0 text-right',
  subHeading: 'text-xl font-bold leading-7 text-[rgba(0,0,0,0.8)]',
  sh1_large: 'text-2xl font-bold leading-8 text-[var(--foreground)]',
  sh1: 'text-xl font-normal leading-7 text-[var(--muted-foreground)]',
  sh2: 'text-base font-bold leading-6 text-[var(--foreground)]',
  sh3: 'text-sm font-normal leading-[18px] text-[var(--muted-foreground)]',
  hightlightedText:
    'bg-[var(--muted)] text-xs font-bold leading-[15.6px] text-center text-[var(--foreground)] min-w-[102px] p-[7px]',
  userId:
    'px-[7px] py-[1px] gap-2 rounded flex items-center justify-center bg-[var(--muted)] text-[10px] font-bold leading-4 text-left text-[var(--muted-foreground)] min-w-max max-w-max',
  inputLabel: 'text-xs font-medium leading-4 text-left',
};

interface TextProps extends React.HTMLAttributes<HTMLElement> {
  variant?: TextVariant;
  as?: TextElement;
  className?: string;
  children?: React.ReactNode;
}

export const Text: React.FC<TextProps> = ({
  variant = 'body',
  as = 'span',
  className = '',
  children,
  ...props
}) => {
  const Component = as;
  const classes = `${variantClasses[variant] || variantClasses.body} ${className}`;

  return (
    <Component className={classes} {...props}>
      {children}
    </Component>
  );
};

export default Text;
