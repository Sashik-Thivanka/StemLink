type IconProps = { class?: string; label?: string };

export function IconMenu({ class: c }: IconProps) {
  return (
    <svg class={c} width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
    </svg>
  );
}

export function IconSearch({ class: c }: IconProps) {
  return (
    <svg class={c} width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="6" fill="none" stroke="currentColor" stroke-width="2" />
      <path d="M16 16l5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
    </svg>
  );
}

export function IconBell({ class: c }: IconProps) {
  return (
    <svg class={c} width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M6 10a6 6 0 1 1 12 0c0 5 2 6 2 6H4s2-1 2-6M10 18a2 2 0 0 0 4 0"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
      />
    </svg>
  );
}

export function IconMore({ class: c }: IconProps) {
  return (
    <svg class={c} width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="6" cy="12" r="1.5" fill="currentColor" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      <circle cx="18" cy="12" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function IconBack({ class: c }: IconProps) {
  return (
    <svg class={c} width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
    </svg>
  );
}

export function IconHome({ class: c }: IconProps) {
  return (
    <svg class={c} width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linejoin="round"
      />
    </svg>
  );
}

export function IconScience({ class: c }: IconProps) {
  return (
    <svg class={c} width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M10 3v6l-6 10a2 2 0 0 0 1.7 3h14.6a2 2 0 0 0 1.7-3l-6-10V3" fill="none" stroke="currentColor" stroke-width="2" />
    </svg>
  );
}

export function IconBook({ class: c }: IconProps) {
  return (
    <svg class={c} width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 5h7a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM16 5h3v18h-3" fill="none" stroke="currentColor" stroke-width="2" />
    </svg>
  );
}

export function IconSettings({ class: c }: IconProps) {
  return (
    <svg class={c} width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
      />
      <path
        d="M19.4 13a7.9 7.9 0 0 0 .1-2l2-1.6-2-3.4-2.4 1a8 8 0 0 0-1.7-1l-.4-2.6H9l-.4 2.6a8 8 0 0 0-1.7 1l-2.4-1-2 3.4 2 1.6a7.9 7.9 0 0 0 0 2l-2 1.6 2 3.4 2.4-1a8 8 0 0 0 1.7 1l.4 2.6h6l.4-2.6a8 8 0 0 0 1.7-1l2.4 1 2-3.4-2-1.6z"
        fill="none"
        stroke="currentColor"
        stroke-width="1.75"
        stroke-linejoin="round"
      />
    </svg>
  );
}

export function IconCheck({ class: c }: IconProps) {
  return (
    <svg class={c} width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 12l4 4 8-9" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" />
    </svg>
  );
}

export function IconPlay({ class: c }: IconProps) {
  return (
    <svg class={c} width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 6v12l10-6z" fill="currentColor" />
    </svg>
  );
}