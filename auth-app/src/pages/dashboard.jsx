import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem('user'));

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  const stats = [
    {
      label: 'Resume score',
      value: '86%',
      hint: 'Strong keyword coverage',
    },
    {
      label: 'Matched skills',
      value: '18',
      hint: 'From your latest upload',
    },
    {
      label: 'Ready to apply',
      value: 'Yes',
      hint: 'Profile is actionable',
    },
  ];

  const skills = [
    'JavaScript',
    'React',
    'Node.js',
    'MongoDB',
    'TypeScript',
    'Docker',
  ];

  const steps = [
    'Upload a fresh PDF resume to extract your latest skills.',
    'Review the matched skill list and improve weak keywords.',
    'Use the Job Matching module to rank roles by fit score.',
  ];

  const activity = [
    {
      title: 'Resume analyzed',
      detail: 'PDF parsed and skills extracted successfully.',
    },
    {
      title: 'Profile stored',
      detail: 'Resume text saved to MongoDB for later matching.',
    },
    {
      title: 'Next action',
      detail: 'Generate personalized job matches from the saved profile.',
    },
  ];

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_#16314f_0%,_#0f172a_38%,_#020617_100%)] text-white">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-5 sm:px-6 lg:px-8">
        <header className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 px-5 py-4 shadow-2xl shadow-slate-950/40 backdrop-blur md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-300/80">
              OneAI Resume Intelligence
            </p>

            <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Dashboard
            </h1>

            <p className="mt-1 text-sm text-slate-300">
              Welcome back, {user?.name || 'User'}. Your resume pipeline is
              ready.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              onClick={() => navigate('/dashboard/upload-resume')}
              className="inline-flex items-center justify-center rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Upload Resume
            </button>

            <button
              onClick={logout}
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Logout
            </button>
          </div>
        </header>

        <main className="mt-6 grid gap-6 lg:grid-cols-12">
          <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/8 p-6 shadow-2xl shadow-slate-950/30 lg:col-span-7 lg:p-8">
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(34,211,238,0.16),rgba(59,130,246,0.08),transparent_60%)]" />
            <div className="relative z-10">
              <div className="flex flex-wrap gap-3">
                <span className="rounded-full border border-cyan-300/30 bg-cyan-300/10 px-3 py-1 text-xs font-medium text-cyan-200">
                  AI resume parsing
                </span>
                <span className="rounded-full border border-emerald-300/30 bg-emerald-300/10 px-3 py-1 text-xs font-medium text-emerald-200">
                  Skills extracted
                </span>
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200">
                  Job matching ready
                </span>
              </div>

              <h2 className="mt-6 max-w-2xl text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Turn every resume upload into a structured career profile.
              </h2>

              <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
                Parse PDF resumes, extract marketable skills, and save the
                result for downstream job matching. This dashboard is the
                control center for the whole flow.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-white/10 bg-slate-950/35 p-4 backdrop-blur"
                  >
                    <p className="text-xs uppercase tracking-[0.22em] text-slate-400">
                      {stat.label}
                    </p>
                    <p className="mt-3 text-3xl font-semibold text-white">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-sm text-slate-300">{stat.hint}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <aside className="grid gap-6 lg:col-span-5">
            <div className="rounded-3xl border border-white/10 bg-white p-6 text-slate-900 shadow-2xl shadow-slate-950/20">
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-700">
                Profile snapshot
              </p>

              <div className="mt-5 flex items-end justify-between">
                <div>
                  <p className="text-5xl font-semibold tracking-tight">86</p>
                  <p className="mt-2 text-sm text-slate-500">
                    Resume readiness score
                  </p>
                </div>

                <div className="flex h-28 w-28 items-center justify-center rounded-full border-8 border-cyan-100 bg-cyan-50">
                  <div className="text-center">
                    <p className="text-xs uppercase tracking-[0.2em] text-cyan-700">
                      Fit
                    </p>
                    <p className="text-lg font-semibold text-slate-900">High</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-white/10 bg-slate-950/35 p-6 shadow-2xl shadow-slate-950/25 backdrop-blur">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-300/90">
                    Next steps
                  </p>
                  <h3 className="mt-2 text-xl font-semibold text-white">
                    Build the matching pipeline
                  </h3>
                </div>

                <div className="rounded-2xl bg-cyan-400/15 px-3 py-2 text-sm font-semibold text-cyan-200">
                  03
                </div>
              </div>

              <div className="mt-5 space-y-4">
                {steps.map((step, index) => (
                  <div
                    key={step}
                    className="flex gap-4 rounded-2xl border border-white/8 bg-white/5 p-4"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cyan-400 text-sm font-bold text-slate-950">
                      {index + 1}
                    </div>
                    <p className="text-sm leading-6 text-slate-300">{step}</p>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </main>

        <section className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl shadow-slate-950/30 backdrop-blur lg:col-span-7">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-300/90">
                  Activity log
                </p>
                <h3 className="mt-2 text-xl font-semibold text-white">
                  What happened after upload
                </h3>
              </div>

              <span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1 text-xs font-medium text-emerald-200">
                Live pipeline
              </span>
            </div>

            <div className="mt-6 space-y-4">
              {activity.map((item) => (
                <div
                  key={item.title}
                  className="flex gap-4 rounded-2xl border border-white/8 bg-slate-950/30 p-4"
                >
                  <div className="mt-1 h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_0_6px_rgba(34,211,238,0.12)]" />
                  <div>
                    <h4 className="font-semibold text-white">{item.title}</h4>
                    <p className="mt-1 text-sm leading-6 text-slate-300">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white p-6 text-slate-900 shadow-2xl shadow-slate-950/20 lg:col-span-5">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-700">
              Quick action
            </p>

            <h3 className="mt-2 text-2xl font-semibold tracking-tight">
              Upload a resume and start matching jobs.
            </h3>

            <p className="mt-3 text-sm leading-6 text-slate-600">
              The upload flow now parses your PDF, extracts skills, and stores
              the data for the next AI step.
            </p>

            <button
              onClick={() => navigate('/dashboard/upload-resume')}
              className="mt-6 w-full rounded-2xl bg-slate-950 px-5 py-4 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              Upload Resume Now
            </button>

            <div className="mt-6 rounded-2xl bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                Goal
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-700">
                Build a clean job matching experience that can rank roles and
                explain why each job is relevant.
              </p>
            </div>
          </div>
        </section>

        <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 px-6 py-5 text-sm text-slate-300 backdrop-blur">
          Dashboard tip: keep the resume in PDF format for best parsing results.
        </div>
      </div>
    </div>
  );
}
