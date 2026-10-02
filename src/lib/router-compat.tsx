/**
 * Thin compatibility layer so page components can keep using the familiar
 * `Link` / `useNavigate` / `useParams` / `useLocation` / `<Navigate />` API
 * while the app runs on TanStack Router.
 */
import {
  Link as TsLink,
  useNavigate as useTsNavigate,
  useLocation as useTsLocation,
  useParams as useTsParams,
} from "@tanstack/react-router";
import { useEffect, type ComponentProps, type ReactNode } from "react";

type LinkProps = Omit<ComponentProps<typeof TsLink>, "to"> & {
  to: string;
  children?: ReactNode;
};

export function Link({ to, ...props }: LinkProps) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return <TsLink to={to as any} {...(props as any)} />;
}

export function useNavigate() {
  const navigate = useTsNavigate();
  return (to: string, options?: { replace?: boolean }) =>
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    navigate({ to: to as any, replace: options?.replace });
}

export function useLocation() {
  return useTsLocation();
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function useParams(): Record<string, string> {
  return useTsParams({ strict: false }) as Record<string, string>;
}

export function Navigate({ to, replace }: { to: string; replace?: boolean }) {
  const navigate = useNavigate();
  useEffect(() => {
    navigate(to, { replace });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [to]);
  return null;
}
