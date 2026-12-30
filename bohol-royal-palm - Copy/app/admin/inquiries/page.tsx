import Link from "next/link";

export default function InquiriesPage() {
  return (
    <section className="mx-auto max-w-2xl rounded-2xl border border-stone-200 bg-white p-6 shadow-sm sm:p-8">
      <h2 className="text-xl font-semibold text-stone-900">Contact the resort owner</h2>
      <p className="mt-3 text-sm leading-6 text-stone-600">
        Guests contact the owner through Facebook Messenger. This website does not
        collect or store booking inquiries in the owner portal.
      </p>
      <a
        className="mt-5 inline-flex rounded-lg bg-blue-950 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-900"
        href="https://m.me/cskilen1998"
        target="_blank"
        rel="noreferrer"
      >
        Open Facebook Messenger
      </a>
      <div className="mt-5">
        <Link className="text-sm font-medium text-blue-900 underline" href="/admin">
          Return to owner dashboard
        </Link>
      </div>
    </section>
  );
}
