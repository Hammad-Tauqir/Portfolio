import Link from "next/link";
export default function NotFound() {
  return (
    <main className="wrap notfound" id="main-content">
      <p className="eyebrow">404 · Page not found</p>
      <h1>Nothing here yet.</h1>
      <p>This page may have moved, or the address may be incorrect.</p>
      <Link className="btn btn-primary" href="/">
        Go home
      </Link>
    </main>
  );
}
