import { notFound } from "next/navigation";

// No catalog fallback if a host invokes the route without the proxy.
export default function Retired() {
  notFound();
}
