import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-gray-800 text-white p-4">
        <Link href="/" className="mr-4">Home</Link>
        <Link href="/riders" className="mr-4">Riders</Link>
        <Link href="/add" className="mr-4">Add Rider</Link>
        <Link href="/compare" className="mr-4">Compare Riders</Link>
        <Link href="/summary" className="mr-4">Summary</Link>
        <Link href="/rankings" className="mr-4">Rankings</Link>

    </nav>
  );
}