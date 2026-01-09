import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export function Hero() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Content */}
          <div className="space-y-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              Build your next{' '}
              <span className="text-primary">great idea</span>{' '}
              faster than ever
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground max-w-lg">
              The modern platform for building scalable applications.
              Ship features faster with our powerful tools and seamless integrations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/signup">
                <Button size="lg" className="w-full sm:w-auto">
                  Get Started Free
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="#features">
                <Button size="lg" variant="outline" className="w-full sm:w-auto">
                  Learn More
                </Button>
              </Link>
            </div>
            <p className="text-sm text-muted-foreground">
              No credit card required. Start building in minutes.
            </p>
          </div>

          {/* Right side - Visual */}
          <div className="relative">
            <div className="aspect-square bg-gradient-to-br from-primary/20 via-primary/10 to-background rounded-3xl flex items-center justify-center">
              <div className="w-3/4 h-3/4 bg-background rounded-2xl shadow-2xl border flex items-center justify-center">
                <div className="text-center space-y-4 p-8">
                  <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                    <div className="w-8 h-8 bg-primary rounded-lg" />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Your app preview here
                  </p>
                </div>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary/10 rounded-full blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
