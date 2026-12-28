export const Tag = ({ children }: { children: React.ReactNode }) => (
  <li className="rounded-md border border-border-subtle px-3 py-1.5 font-mono text-xs text-text-secondary transition hover:border-border-strong hover:text-text-primary">
    {children}
  </li>
);
