import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { config } from '@/config/config';
import { ChevronRight } from 'lucide-react';

export default function Index() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Redirect to dashboard if authenticated
  useEffect(() => {
    if (isAuthenticated && config.enableLogin) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="flex min-h-screen flex-col">
      {/* Header */}
      <header className="sticky top-0 z-30 flex h-14 items-center border-b bg-background px-4 md:px-6">
        <div className="flex w-full items-center justify-between">
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-semibold">Enterprise Boilerplate</h1>
          </div>
          <div className="flex items-center gap-2">
            {isAuthenticated ? (
              <Button asChild size="sm">
                <Link to="/dashboard">Go to Dashboard</Link>
              </Button>
            ) : (
              <>
                <Button asChild variant="ghost" size="sm">
                  <Link to="/signin">Sign in</Link>
                </Button>
                <Button asChild size="sm">
                  <Link to="/signup">Sign up</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-muted/40 py-20 md:py-32">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                  Enterprise-grade React Boilerplate
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  A modular, scalable, production-ready boilerplate for enterprise web applications.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Button asChild size="lg">
                  <Link to={isAuthenticated ? "/dashboard" : "/signup"}>
                    Get Started
                    <ChevronRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href="https://github.com/" target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                </Button>
              </div>
            </div>
            <div className="rounded-xl border bg-card p-4 shadow-sm">
              <div className="h-full w-full rounded-lg bg-muted/50 p-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 opacity-50">
                    <div className="h-3 w-3 rounded-full bg-red-500" />
                    <div className="h-3 w-3 rounded-full bg-yellow-500" />
                    <div className="h-3 w-3 rounded-full bg-green-500" />
                  </div>
                  <div className="space-y-2 rounded-lg bg-background p-4 font-mono text-sm text-muted-foreground shadow-sm">
                    <div className="flex gap-1">
                      <span className="text-primary">$</span>
                      <span className="opacity-50">npm</span>
                      <span className="opacity-50">create</span>
                      <span className="opacity-50">vite</span>
                      <span className="opacity-50">my-app</span>
                      <span className="opacity-50">--template</span>
                      <span className="text-green-500">react-ts</span>
                    </div>
                    <div className="flex gap-1">
                      <span className="text-primary">$</span>
                      <span className="opacity-50">cd</span>
                      <span className="text-blue-500">my-app</span>
                    </div>
                    <div className="flex gap-1">
                      <span className="text-primary">$</span>
                      <span className="opacity-50">npm</span>
                      <span className="text-green-500">install</span>
                    </div>
                    <div className="flex gap-1">
                      <span className="text-primary">$</span>
                      <span className="opacity-50">npm</span>
                      <span className="text-green-500">run</span>
                      <span className="text-blue-500">dev</span>
                    </div>
                    <div className="mt-2 text-center opacity-50">Enterprise Boilerplate is ready!</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 md:py-16 lg:py-20">
        <div className="container grid gap-6 px-4 md:px-6 lg:grid-cols-3 lg:gap-10">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold">Modern Stack</h2>
            <p className="text-muted-foreground">
              Built with React, TypeScript, Vite, and Tailwind CSS for optimal performance and developer experience.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold">Enterprise-Ready</h2>
            <p className="text-muted-foreground">
              Includes authentication, routing, state management, and error handling for production applications.
            </p>
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold">Customizable</h2>
            <p className="text-muted-foreground">
              Fully modular architecture makes it easy to add, remove, or modify components and features.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t py-6 md:py-0">
        <div className="container flex flex-col items-center justify-between gap-4 px-4 md:h-16 md:flex-row md:px-6">
          <p className="text-center text-sm text-muted-foreground md:text-left">
            &copy; 2025 Enterprise Boilerplate. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm text-muted-foreground">
            <Link className="underline-offset-4 hover:underline" to="/">
              Home
            </Link>
            <Link className="underline-offset-4 hover:underline" to="/">
              About
            </Link>
            <Link className="underline-offset-4 hover:underline" to="/">
              Privacy
            </Link>
            <Link className="underline-offset-4 hover:underline" to="/">
              Terms
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}