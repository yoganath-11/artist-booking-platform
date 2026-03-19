import { Search, CalendarCheck, Music, CheckCircle } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      title: "Discover Artists",
      description: "Browse our curated selection of top-tier musicians, DJs, and performers from across India using our powerful search filters.",
      icon: <Search className="w-8 h-8 text-primary-600" />,
    },
    {
      title: "Review & Compare",
      description: "View detailed profiles, watch performance videos, read verified reviews, and check transparent, upfront pricing.",
      icon: <Music className="w-8 h-8 text-primary-600" />,
    },
    {
      title: "Request & Book",
      description: "Select your event date and submit a booking request. Once accepted, securely pay the deposit to lock in the talent.",
      icon: <CalendarCheck className="w-8 h-8 text-primary-600" />,
    },
    {
      title: "Enjoy the Event",
      description: "Sit back and relax as the artist brings your event to life. We handle the logistics and provide 24/7 support.",
      icon: <CheckCircle className="w-8 h-8 text-primary-600" />,
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white border-b border-slate-100 scroll-mt-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-outfit font-bold text-4xl text-slate-900 mb-4">How It Works</h2>
          <p className="text-lg text-slate-600">
            Booking extraordinary talent for your event has never been easier. We've streamlined the entire process from discovery to performance.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-white rounded-full flex items-center justify-center font-outfit font-bold text-xl text-primary-600 shadow-sm border border-slate-100">
                {index + 1}
              </div>
              <div className="w-16 h-16 bg-primary-50 rounded-2xl flex items-center justify-center mb-6 mt-4">
                {step.icon}
              </div>
              <h3 className="font-outfit font-bold text-xl text-slate-900 mb-3">{step.title}</h3>
              <p className="text-slate-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
