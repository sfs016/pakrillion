import Link from "next/link";

export default function NotFound() {
  return (
    <main className="lost">
      <h1>You drifted off course</h1>
      <p>There is nothing at this address.</p>
      <Link href="/" className="button gold">
        Back to the drop zone
      </Link>
    </main>
  );
}
