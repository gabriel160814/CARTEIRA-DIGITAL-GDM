/**
 * Filosofia visual GDM: Neo-Finance Editorial.
 * Azul-marinho institucional, monograma GDM como arquitetura de fundo,
 * composição assimétrica, cartões em camadas e microinterações precisas.
 */
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import { useMemo, useState } from "react";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { CardColorProvider, useCardColor } from "./contexts/CardColorContext";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import PixPage from "./pages/PixPage";
import TransferPage from "./pages/TransferPage";
import PaymentPage from "./pages/PaymentPage";
import CardManagementPage from "./pages/CardManagementPage";

type PaletteMode = "light" | "dark";

const buildTheme = (mode: PaletteMode, primaryColor: { main: string; light: string; dark: string }) =>
  createTheme({
    palette: {
      mode,
      primary: {
        main: primaryColor.main,
        light: primaryColor.light,
        dark: primaryColor.dark,
        contrastText: "#f5fbff",
      },
      secondary: {
        main: "#38bdf8",
        light: "#7dd3fc",
        dark: "#0369a1",
        contrastText: "#061526",
      },
      background: {
        default: mode === "dark" ? "#020b1b" : "#f4f8fd",
        paper: mode === "dark" ? "rgba(5, 18, 40, 0.88)" : "rgba(255, 255, 255, 0.92)",
      },
      text: {
        primary: mode === "dark" ? "#eef7ff" : "#061526",
        secondary: mode === "dark" ? "#a9c2dc" : "#4f647a",
      },
      divider: mode === "dark" ? "rgba(148, 204, 255, 0.16)" : "rgba(8, 47, 99, 0.12)",
    },
    typography: {
      fontFamily: "'Source Sans 3', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      h1: {
        fontFamily: "'Sora', 'Source Sans 3', sans-serif",
        fontWeight: 800,
        letterSpacing: "-0.06em",
      },
      h2: {
        fontFamily: "'Sora', 'Source Sans 3', sans-serif",
        fontWeight: 800,
        letterSpacing: "-0.045em",
      },
      h3: {
        fontFamily: "'Sora', 'Source Sans 3', sans-serif",
        fontWeight: 750,
        letterSpacing: "-0.035em",
      },
      h4: {
        fontFamily: "'Sora', 'Source Sans 3', sans-serif",
        fontWeight: 750,
        letterSpacing: "-0.03em",
      },
      button: {
        fontFamily: "'Sora', 'Source Sans 3', sans-serif",
        fontWeight: 700,
        textTransform: "none",
      },
    },
    shape: {
      borderRadius: 24,
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            minHeight: "100vh",
            backgroundImage:
              mode === "dark"
                ? "radial-gradient(circle at 12% 18%, rgba(56,189,248,0.18), transparent 28%), linear-gradient(135deg, #020b1b 0%, #061f46 50%, #020b1b 100%)"
                : "radial-gradient(circle at 10% 16%, rgba(8,47,99,0.12), transparent 26%), linear-gradient(135deg, #f4f8fd 0%, #ffffff 48%, #e8f2fb 100%)",
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 999,
            paddingInline: 22,
            boxShadow: "none",
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 28,
            border: mode === "dark" ? "1px solid rgba(148,204,255,0.14)" : "1px solid rgba(8,47,99,0.10)",
            boxShadow: mode === "dark" ? "0 28px 80px rgba(0,0,0,0.42)" : "0 28px 80px rgba(8,47,99,0.10)",
            backdropFilter: "blur(18px)",
          },
        },
      },
    },
  });

function AppRouter({ mode, toggleMode }: { mode: PaletteMode; toggleMode: () => void }) {
  return (
    <Switch>
      <Route path="/">
        <Home mode={mode} toggleMode={toggleMode} />
      </Route>
      <Route path="/carteira">
        <Dashboard mode={mode} toggleMode={toggleMode} />
      </Route>
      <Route path="/pix">
        <PixPage mode={mode} toggleMode={toggleMode} />
      </Route>
      <Route path="/transferir">
        <TransferPage mode={mode} toggleMode={toggleMode} />
      </Route>
      <Route path="/pagar">
        <PaymentPage mode={mode} toggleMode={toggleMode} />
      </Route>
      <Route path="/cartao">
        <CardManagementPage mode={mode} toggleMode={toggleMode} />
      </Route>
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function AppContent() {
  const [mode, setMode] = useState<PaletteMode>("dark");
  const { selectedColor } = useCardColor();
  const theme = useMemo(() => buildTheme(mode, {
    main: selectedColor.hex,
    light: selectedColor.light,
    dark: selectedColor.dark,
  }), [mode, selectedColor]);
  const toggleMode = () => setMode((current) => (current === "dark" ? "light" : "dark"));

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppRouter mode={mode} toggleMode={toggleMode} />
    </ThemeProvider>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <CardColorProvider>
        <AppContent />
      </CardColorProvider>
    </ErrorBoundary>
  );
}
