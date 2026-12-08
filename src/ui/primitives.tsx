import type { ComponentChildren, ComponentProps } from 'preact';

type ButtonProps = ComponentProps<'button'> & {
  variant?: 'filled' | 'tonal' | 'outlined' | 'text';
  fullWidth?: boolean;
  disabled?: boolean;
  children: ComponentChildren;
};

export function Button({
  variant = 'filled',
  fullWidth,
  disabled,
  class: className,
  children,
  ...rest
}: ButtonProps) {
  const classes = ['m3-btn', `m3-btn--${variant}`, fullWidth ? 'm3-btn--full' : '', className]
    .filter(Boolean)
    .join(' ');
  return (
    <button type="button" class={classes} disabled={disabled} {...rest}>
      {children}
    </button>
  );
}

export function IconButton({
  label,
  class: className,
  children,
  ...rest
}: ComponentProps<'button'> & { label: string; children: ComponentChildren }) {
  return (
    <button type="button" class={['m3-icon-btn', className].filter(Boolean).join(' ')} aria-label={label} {...rest}>
      {children}
    </button>
  );
}

export function Card({
  variant = 'outlined',
  class: className,
  children,
  ...rest
}: ComponentProps<'article'> & { variant?: 'outlined' | 'hero'; children: ComponentChildren }) {
  return (
    <article class={['m3-card', `m3-card--${variant}`, className].filter(Boolean).join(' ')} {...rest}>
      {children}
    </article>
  );
}

export function Chip({
  selected,
  class: className,
  children,
  ...rest
}: ComponentProps<'button'> & { selected?: boolean; children: ComponentChildren }) {
  return (
    <button
      type="button"
      class={['m3-chip', selected ? 'm3-chip--selected' : '', className].filter(Boolean).join(' ')}
      {...rest}
    >
      {children}
    </button>
  );
}

export function AssistChip({ children }: { children: ComponentChildren }) {
  return <span class="m3-assist-chip">{children}</span>;
}

export function LiveRegion({ message }: { message: string }) {
  return (
    <div class="visually-hidden" aria-live="polite" aria-atomic="true">
      {message}
    </div>
  );
}