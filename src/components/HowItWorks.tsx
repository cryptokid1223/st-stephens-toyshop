export function HowItWorks() {
  const steps = [
    {
      icon: "🔍",
      title: "Pick a toy",
      description: "Browse this week's cool toys!",
    },
    {
      icon: "🛒",
      title: "Add to your bag",
      description: "Choose your favorite!",
    },
    {
      icon: "🏫",
      title: "Get it at school",
      description: "We'll bring it to your class!",
    },
  ];

  return (
    <section className="mt-12 rounded-3xl bg-white/80 p-6 shadow-lg">
      <h2 className="font-heading text-2xl font-bold text-sky-700">
        How It Works
      </h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {steps.map((step) => (
          <div
            key={step.title}
            className="flex flex-col items-center rounded-2xl bg-sky-50/70 p-4 text-center shadow-sm"
          >
            <div className="text-3xl">{step.icon}</div>
            <h3 className="mt-2 font-heading text-lg font-semibold text-sky-800">
              {step.title}
            </h3>
            <p className="mt-1 text-sm text-slate-600">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

