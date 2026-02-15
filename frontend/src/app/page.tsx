import Link from 'next/link';
import { ArrowRight, CheckCircle2, Camera, Smartphone, Shield, Zap, Users, Layout } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 lg:py-40 overflow-hidden bg-background">
        <div className="container px-4 md:px-6 mx-auto relative z-10">
          <div className="flex flex-col items-center text-center space-y-8 max-w-4xl mx-auto">
            <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              <span className="flex h-2 w-2 rounded-full bg-primary mr-2"></span>
              AI-Powered Event Photography
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground">
              Instant Photo Delivery for <br className="hidden md:block" />
              <span className="text-primary">Modern Events</span>
            </h1>

            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl leading-relaxed">
              Snapory uses advanced facial recognition to deliver event photos to guests instantly. No searching, no waiting—just magic.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-4">
              <Link
                href="/create-event"
                className="inline-flex items-center justify-center h-12 px-8 rounded-md bg-primary text-primary-foreground font-medium transition-colors hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              >
                Create Event
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
              <Link
                href="/event/DEMO24"
                className="inline-flex items-center justify-center h-12 px-8 rounded-md border border-input bg-background text-foreground font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
              >
                Try Live Demo
              </Link>
            </div>

            <div className="pt-12 flex items-center gap-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                <span>99.9% Accuracy</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                <span>Zero App Download</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                <span>Privacy First</span>
              </div>
            </div>
          </div>
        </div>

        {/* Abstract Background Decoration */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-100/50 via-background to-background dark:from-indigo-950/20 dark:via-background dark:to-background"></div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 bg-secondary/30">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-lg text-muted-foreground">
              Three simple steps to automate your event photography workflow.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                title: "Create Event",
                desc: "Generate a unique QR code for your event in seconds. Display it at the venue entrance.",
                icon: <Layout className="h-8 w-8 text-primary" />,
                step: "01"
              },
              {
                title: "Upload Live",
                desc: "Photographers upload photos during the event. Our AI instantly processes and indexes every face.",
                icon: <Camera className="h-8 w-8 text-primary" />,
                step: "02"
              },
              {
                title: "Guests Delight",
                desc: "Guests scan, take a selfie, and get a personalized gallery of just their photos.",
                icon: <Smartphone className="h-8 w-8 text-primary" />,
                step: "03"
              }
            ].map((feature, i) => (
              <div key={i} className="relative group bg-background p-8 rounded-xl border border-border transition-shadow hover:shadow-lg">
                <div className="absolute top-6 right-8 text-6xl font-bold text-secondary opacity-50 select-none pointer-events-none group-hover:opacity-30 transition-opacity">
                  {feature.step}
                </div>
                <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-background">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            <div>
              <h2 className="text-3xl font-bold mb-4">Why Pros Trust Snapory</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Built for scale, privacy, and speed. The perfect tool for weddings, corporate events, and parties.
              </p>
              <Link href="/create-event" className="text-primary font-medium hover:underline inline-flex items-center">
                Start your first event <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </div>

            {[
              { title: "99.9% Accurate AI", desc: "State-of-the-art face recognition models ensure precise matching even in crowds.", icon: <Zap className="h-5 w-5" /> },
              { title: "Privacy First", desc: "Photos are only visible to the people in them. Fully GDPR compliant security.", icon: <Shield className="h-5 w-5" /> },
              { title: "Unlimited Scale", desc: "From 50 to 50,000 guests. Our cloud architecture scales instantly with demand.", icon: <Users className="h-5 w-5" /> },
              { title: "Zero App Download", desc: "Web-based experience. Works on every iPhone and Android browser immediately.", icon: <Smartphone className="h-5 w-5" /> },
              { title: "Fast Delivery", desc: "Photos are available to guests seconds after being uploaded by the photographer.", icon: <Zap className="h-5 w-5" /> },
            ].map((item, i) => (
              <div key={i} className="flex gap-4">
                <div className="mt-1 h-10 w-10 shrink-0 rounded-lg bg-secondary flex items-center justify-center text-foreground">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground">
        <div className="container px-4 md:px-6 mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready to wow your clients?
          </h2>
          <p className="text-xl text-primary-foreground/80 mb-10 max-w-2xl mx-auto">
            Join thousands of photographers delivering photos the modern way.
          </p>
          <Link
            href="/create-event"
            className="inline-flex items-center justify-center h-14 px-10 rounded-full bg-background text-primary font-bold text-lg transition-transform hover:scale-105"
          >
            Get Started for Free
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-secondary/50 border-t border-border">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center mb-8">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <span className="text-2xl font-bold tracking-tight">Snapory</span>
            </div>
            <div className="flex flex-wrap justify-center gap-8 text-sm text-muted-foreground">
              <Link href="#" className="hover:text-foreground transition-colors">Privacy Policy</Link>
              <Link href="#" className="hover:text-foreground transition-colors">Terms of Service</Link>
              <Link href="#" className="hover:text-foreground transition-colors">Contact Support</Link>
            </div>
          </div>
          <p className="text-center md:text-left text-sm text-muted-foreground">
            © {new Date().getFullYear()} Snapory Inc. Designed for the future of photography.
          </p>
        </div>
      </footer>
    </div>
  );
}
