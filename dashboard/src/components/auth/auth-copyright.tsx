type AuthCopyrightProps = {
  className?: string;
};

export function AuthCopyright({
  className = "text-xs text-muted-foreground",
}: AuthCopyrightProps) {
  return (
    <p className={className}>
      Copyright © {new Date().getFullYear()} Baba.ge. All rights reserved.
    </p>
  );
}
