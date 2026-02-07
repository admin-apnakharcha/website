import Link from "next/link";

const StudentJump = () => {
  return (
    <section className="px-6 pb-12">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-3xl border border-black/10 shadow-md p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-soft mb-2">Students</p>
            <h3 className="text-2xl font-bold text-ink">Looking to work with us?</h3>
            <p className="text-mid mt-2">Join the Student Partner Network and get early access benefits.</p>
          </div>
          <Link
            href="/student-network"
            className="px-6 py-3 bg-black text-white rounded-full font-semibold shadow-md"
          >
            Join Student Network
          </Link>
        </div>
      </div>
    </section>
  );
};

export default StudentJump;
