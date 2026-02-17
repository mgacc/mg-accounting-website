import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Team from "./pages/Team";
import Clients from "./pages/Clients";
import Contact from "@/pages/Contact";
import ThankYou from "@/pages/ThankYou";
import Layout from "./components/Layout";
import LoadingScreen from "./components/LoadingScreen";

/**
 * Design Philosophy: Modern Minimalist Professional
 * - All pages wrapped with Layout component for consistent header/footer
 * - RTL support for Arabic
 * - Clean routing structure
 */

function Router() {
  return (
    <>
      <LoadingScreen />
      <Layout>
        <Switch>
        <Route path="/" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/services" component={Services} />
        <Route path="/team" component={Team} />
        <Route path="/clients" component={Clients} />
        <Route path="/contact" component={Contact} />
      <Route path="/thank-you" component={ThankYou} />
        <Route path="/404" component={NotFound} />
        {/* Final fallback route */}
        <Route component={NotFound} />
        </Switch>
      </Layout>
    </>
  );
}

function App() {
  return (
    <ErrorBoundary>

        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>

    </ErrorBoundary>
  );
}

export default App;
