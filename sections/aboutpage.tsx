import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="flex-grow bg-[#f8fafc] pt-28 pb-16">
        <div className="container mx-auto px-4 md:px-6 lg:px-8 max-w-6xl">
          <div className="rounded-[2rem] bg-white p-8 md:p-12 shadow-xl shadow-slate-200/40">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-blue/5 text-primary-blue text-sm font-semibold mb-5">
                About SkaiMitra
              </span>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-text-dark mb-6">
                A smarter learning platform for schools and classrooms
              </h1>
              <p className="text-lg text-text-dark/75 leading-relaxed mb-8">
                SkaiMitra empowers schools with AI-driven digital learning, course management, and real-time insights. We help administrators, teachers, students, and parents connect together more effectively through personalized learning, interactive assessments, and performance analytics.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                <h2 className="text-xl font-semibold text-text-dark mb-3">Why SkaiMitra?</h2>
                <p className="text-text-dark/75 leading-relaxed">
                  Designed specifically for schools, SkaiMitra reduces manual work, improves student engagement, and gives teachers easy tools to deliver better instruction.
                </p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                <h2 className="text-xl font-semibold text-text-dark mb-3">Our mission</h2>
                <p className="text-text-dark/75 leading-relaxed">
                  To make education more accessible and effective by combining smart analytics, interactive learning, and personalized support into one unified platform.
                </p>
              </div>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              <div className="rounded-3xl bg-primary-blue/5 p-6">
                <p className="text-sm uppercase tracking-[0.2em] text-primary-blue/80 font-semibold mb-3">AI Powered</p>
                <p className="text-text-dark/75 leading-relaxed">
                  Adaptive learning paths that support each student individually.
                </p>
              </div>
              <div className="rounded-3xl bg-primary-blue/5 p-6">
                <p className="text-sm uppercase tracking-[0.2em] text-primary-blue/80 font-semibold mb-3">Role-based</p>
                <p className="text-text-dark/75 leading-relaxed">
                  Dashboards for administrators, teachers, students, and parents.
                </p>
              </div>
              <div className="rounded-3xl bg-primary-blue/5 p-6">
                <p className="text-sm uppercase tracking-[0.2em] text-primary-blue/80 font-semibold mb-3">Real-time insights</p>
                <p className="text-text-dark/75 leading-relaxed">
                  Analytics that help schools act faster and make better decisions.
                </p>
              </div>
            </div>

          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
