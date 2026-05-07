from pathlib import Path

root = Path('/home/ubuntu/gdm-digital-wallet')

files = {
    'client/src/App.tsx': r'''/**
 * Filosofia visual GDM: Neo-Finance Editorial.
 * Azul-marinho institucional, monograma GDM como arquitetura de fundo,
 * composição assimétrica, cartões em camadas e microinterações precisas.
 */
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import { useMemo, useState } from "react";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";

type PaletteMode = "light" | "dark";

const buildTheme = (mode: PaletteMode) =>
  createTheme({
    palette: {
      mode,
      primary: {
        main: "#082f63",
        light: "#1b68ad",
        dark: "#021a3b",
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
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default function App() {
  const [mode, setMode] = useState<PaletteMode>("dark");
  const theme = useMemo(() => buildTheme(mode), [mode]);
  const toggleMode = () => setMode((current) => (current === "dark" ? "light" : "dark"));

  return (
    <ErrorBoundary>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <AppRouter mode={mode} toggleMode={toggleMode} />
      </ThemeProvider>
    </ErrorBoundary>
  );
}
''',
    'client/src/pages/Home.tsx': r'''/**
 * Filosofia visual GDM: Neo-Finance Editorial.
 * Landing assimétrica, azul-marinho institucional, monograma GDM de fundo
 * e narrativa de confiança para abrir a carteira digital.
 */
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";
import LightModeRoundedIcon from "@mui/icons-material/LightModeRounded";
import ShieldRoundedIcon from "@mui/icons-material/ShieldRounded";
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";
import WalletRoundedIcon from "@mui/icons-material/WalletRounded";
import {
  AppBar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  IconButton,
  Stack,
  Toolbar,
  Typography,
  useTheme,
} from "@mui/material";
import { Link } from "wouter";

const heroUrl = "https://d2xsxph8kpxj0f.cloudfront.net/310519663637916836/iRksETXWRjfckhMQdnwpuM/gdm-hero-vault-75Vu7zTAoqkP8sgkcPqiU5.webp";
const cardUrl = "https://d2xsxph8kpxj0f.cloudfront.net/310519663637916836/iRksETXWRjfckhMQdnwpuM/gdm-card-premium-dCuzqKRcF8NfZL3fpw5dtr.webp";

type Props = {
  mode: "light" | "dark";
  toggleMode: () => void;
};

const highlights = [
  { icon: <ShieldRoundedIcon />, label: "Proteção GDM", text: "Camadas visuais de segurança para uma experiência de carteira confiável." },
  { icon: <WalletRoundedIcon />, label: "Saldo rápido", text: "Resumo financeiro, cartões, pix e atalhos de pagamento em um só lugar." },
  { icon: <TrendingUpRoundedIcon />, label: "Controle vivo", text: "Movimentações recentes e métricas pensadas para leitura imediata." },
];

export default function Home({ mode, toggleMode }: Props) {
  const theme = useTheme();
  const isDark = mode === "dark";

  return (
    <Box className="gdm-page gdm-landing" sx={{ color: "text.primary", minHeight: "100vh", overflow: "hidden", position: "relative" }}>
      <Box className="gdm-watermark" aria-hidden="true">GDM</Box>
      <AppBar
        elevation={0}
        position="fixed"
        sx={{
          background: isDark ? "rgba(2, 11, 27, 0.62)" : "rgba(244, 248, 253, 0.72)",
          borderBottom: `1px solid ${theme.palette.divider}`,
          backdropFilter: "blur(18px)",
        }}
      >
        <Toolbar sx={{ maxWidth: 1240, mx: "auto", width: "100%", py: 1 }}>
          <Stack direction="row" spacing={1.2} alignItems="center" sx={{ flexGrow: 1 }}>
            <Box className="gdm-mark">GDM</Box>
            <Box>
              <Typography variant="subtitle1" sx={{ fontFamily: "Sora", fontWeight: 800, lineHeight: 1 }}>GDM Wallet</Typography>
              <Typography variant="caption" color="text.secondary">Carteira digital azul-marinho</Typography>
            </Box>
          </Stack>
          <Stack direction="row" spacing={1} alignItems="center">
            <IconButton onClick={toggleMode} aria-label="Alternar tema claro e escuro" color="inherit">
              {isDark ? <LightModeRoundedIcon /> : <DarkModeRoundedIcon />}
            </IconButton>
            <Button component={Link} href="/carteira" variant="contained" endIcon={<ArrowForwardRoundedIcon />}>Abrir carteira</Button>
          </Stack>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ pt: { xs: 15, md: 18 }, pb: 8, position: "relative", zIndex: 1 }}>
        <Box className="gdm-hero-grid">
          <Stack spacing={4} className="gdm-hero-copy">
            <Chip label="GDM · controle financeiro digital" className="gdm-chip" />
            <Stack spacing={2.6}>
              <Typography variant="h1" sx={{ fontSize: { xs: "3.2rem", md: "6.8rem" }, lineHeight: 0.88, maxWidth: 770 }}>
                Sua carteira digital com presença institucional.
              </Typography>
              <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 620, lineHeight: 1.6, fontWeight: 500 }}>
                Uma interface GDM em azul-marinho para saldo, pagamentos, cartões e movimentações, com leitura rápida e alternância entre tema claro e escuro.
              </Typography>
            </Stack>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
              <Button component={Link} href="/carteira" size="large" variant="contained" endIcon={<ArrowForwardRoundedIcon />}>
                Entrar na carteira
              </Button>
              <Button href="#recursos" size="large" variant="outlined" color="inherit">
                Ver recursos
              </Button>
            </Stack>
            <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
              {highlights.map((item) => (
                <Card key={item.label} className="gdm-mini-card">
                  <CardContent>
                    <Box color="secondary.main" sx={{ mb: 1 }}>{item.icon}</Box>
                    <Typography fontFamily="Sora" fontWeight={800}>{item.label}</Typography>
                    <Typography variant="body2" color="text.secondary">{item.text}</Typography>
                  </CardContent>
                </Card>
              ))}
            </Stack>
          </Stack>

          <Box className="gdm-hero-visual">
            <Box className="gdm-hero-image" sx={{ backgroundImage: `linear-gradient(90deg, ${isDark ? "rgba(2,11,27,.22)" : "rgba(244,248,253,.08)"}, transparent), url(${heroUrl})` }} />
            <Box component="img" src={cardUrl} alt="Cartão digital GDM" className="gdm-floating-card" />
            <Card className="gdm-balance-preview">
              <CardContent>
                <Typography variant="overline" color="text.secondary">Saldo disponível</Typography>
                <Typography variant="h4">R$ 18.420,90</Typography>
                <Typography variant="body2" color="text.secondary">+12,8% em entradas este mês</Typography>
              </CardContent>
            </Card>
          </Box>
        </Box>

        <Box id="recursos" className="gdm-feature-strip">
          <Typography variant="h3">Duas telas, uma identidade consistente.</Typography>
          <Typography color="text.secondary" sx={{ maxWidth: 760 }}>
            A tela inicial apresenta a marca GDM. A segunda tela concentra as funções de carteira: saldo, cartões, transações, pagamentos, pix e ações rápidas.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
''',
    'client/src/pages/Dashboard.tsx': r'''/**
 * Filosofia visual GDM: Neo-Finance Editorial.
 * Dashboard em cockpit financeiro: cartões em camadas, hierarquia forte,
 * azul-marinho como cofre digital e ações objetivas para a carteira.
 */
import AccountBalanceWalletRoundedIcon from "@mui/icons-material/AccountBalanceWalletRounded";
import AddCardRoundedIcon from "@mui/icons-material/AddCardRounded";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import ArrowDownwardRoundedIcon from "@mui/icons-material/ArrowDownwardRounded";
import ArrowUpwardRoundedIcon from "@mui/icons-material/ArrowUpwardRounded";
import CreditCardRoundedIcon from "@mui/icons-material/CreditCardRounded";
import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";
import LightModeRoundedIcon from "@mui/icons-material/LightModeRounded";
import LockRoundedIcon from "@mui/icons-material/LockRounded";
import PaymentsRoundedIcon from "@mui/icons-material/PaymentsRounded";
import PixRoundedIcon from "@mui/icons-material/PixRounded";
import ReceiptLongRoundedIcon from "@mui/icons-material/ReceiptLongRounded";
import SavingsRoundedIcon from "@mui/icons-material/SavingsRounded";
import SendRoundedIcon from "@mui/icons-material/SendRounded";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Divider,
  IconButton,
  LinearProgress,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import { Link } from "wouter";

const dashboardUrl = "https://d2xsxph8kpxj0f.cloudfront.net/310519663637916836/iRksETXWRjfckhMQdnwpuM/gdm-dashboard-orbits-K69ang9vViv5SYETdvWRBQ.webp";
const cardUrl = "https://d2xsxph8kpxj0f.cloudfront.net/310519663637916836/iRksETXWRjfckhMQdnwpuM/gdm-card-premium-dCuzqKRcF8NfZL3fpw5dtr.webp";

type Props = {
  mode: "light" | "dark";
  toggleMode: () => void;
};

const actions = [
  { icon: <PixRoundedIcon />, label: "Pix" },
  { icon: <SendRoundedIcon />, label: "Transferir" },
  { icon: <PaymentsRoundedIcon />, label: "Pagar" },
  { icon: <AddCardRoundedIcon />, label: "Cartão" },
];

const transactions = [
  { name: "Transferência recebida", meta: "Hoje · 10:42", value: "+ R$ 1.250,00", positive: true },
  { name: "Pagamento de boleto", meta: "Ontem · 18:16", value: "- R$ 384,92", positive: false },
  { name: "Compra cartão virtual", meta: "Ontem · 12:08", value: "- R$ 96,70", positive: false },
  { name: "Rendimento carteira", meta: "Segunda · 08:00", value: "+ R$ 42,18", positive: true },
];

export default function Dashboard({ mode, toggleMode }: Props) {
  const theme = useTheme();
  const isDark = mode === "dark";

  return (
    <Box className="gdm-page gdm-dashboard" sx={{ minHeight: "100vh", color: "text.primary", backgroundImage: `linear-gradient(120deg, ${isDark ? "rgba(2,11,27,.88)" : "rgba(244,248,253,.82)"}, ${isDark ? "rgba(2,11,27,.66)" : "rgba(255,255,255,.7)"}), url(${dashboardUrl})` }}>
      <Box className="gdm-watermark dashboard-mark" aria-hidden="true">GDM</Box>
      <Container maxWidth="xl" sx={{ py: { xs: 2, md: 4 }, position: "relative", zIndex: 1 }}>
        <Box className="gdm-dashboard-shell">
          <Box className="gdm-sidebar">
            <Stack spacing={4} sx={{ height: "100%" }}>
              <Stack spacing={1}>
                <Box className="gdm-mark large">GDM</Box>
                <Typography fontFamily="Sora" fontWeight={800}>Wallet</Typography>
                <Typography variant="body2" color="text.secondary">Painel financeiro</Typography>
              </Stack>
              <Stack spacing={1.2}>
                {["Visão geral", "Cartões", "Pagamentos", "Extrato"].map((item, index) => (
                  <Button key={item} className={index === 0 ? "active-nav" : ""} startIcon={index === 0 ? <AccountBalanceWalletRoundedIcon /> : <ReceiptLongRoundedIcon />}>
                    {item}
                  </Button>
                ))}
              </Stack>
              <Card className="gdm-secure-card">
                <CardContent>
                  <LockRoundedIcon color="secondary" />
                  <Typography fontFamily="Sora" fontWeight={800} mt={1}>Ambiente seguro</Typography>
                  <Typography variant="body2" color="text.secondary">Sessão protegida visualmente para operações de carteira.</Typography>
                </CardContent>
              </Card>
            </Stack>
          </Box>

          <Box className="gdm-main-panel">
            <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2} className="gdm-dashboard-topbar">
              <Stack direction="row" alignItems="center" spacing={1.5}>
                <IconButton component={Link} href="/" aria-label="Voltar para tela inicial"><ArrowBackRoundedIcon /></IconButton>
                <Box>
                  <Typography variant="h4">Carteira GDM</Typography>
                  <Typography color="text.secondary">Bem-vindo de volta, Gabriel.</Typography>
                </Box>
              </Stack>
              <Stack direction="row" spacing={1} alignItems="center">
                <Chip label={isDark ? "Tema escuro" : "Tema claro"} variant="outlined" />
                <IconButton onClick={toggleMode} aria-label="Alternar tema claro e escuro" sx={{ border: `1px solid ${theme.palette.divider}` }}>
                  {isDark ? <LightModeRoundedIcon /> : <DarkModeRoundedIcon />}
                </IconButton>
              </Stack>
            </Stack>

            <Box className="gdm-dashboard-grid">
              <Card className="gdm-balance-card">
                <CardContent>
                  <Stack direction={{ xs: "column", md: "row" }} justifyContent="space-between" spacing={3}>
                    <Stack spacing={1.4}>
                      <Typography variant="overline" color="text.secondary">Saldo total</Typography>
                      <Typography variant="h2">R$ 18.420,90</Typography>
                      <Stack direction="row" spacing={1} flexWrap="wrap">
                        <Chip color="secondary" label="+ R$ 2.040,00 no mês" />
                        <Chip variant="outlined" label="Limite: R$ 8.500,00" />
                      </Stack>
                    </Stack>
                    <Box component="img" src={cardUrl} alt="Cartão digital GDM" className="gdm-dashboard-card-img" />
                  </Stack>
                </CardContent>
              </Card>

              <Card className="gdm-actions-card">
                <CardContent>
                  <Typography variant="h5" mb={2}>Ações rápidas</Typography>
                  <Box className="gdm-action-grid">
                    {actions.map((action) => (
                      <Button key={action.label} className="gdm-action-button" startIcon={action.icon}>
                        {action.label}
                      </Button>
                    ))}
                  </Box>
                </CardContent>
              </Card>

              <Card className="gdm-transactions-card">
                <CardContent>
                  <Stack direction="row" alignItems="center" justifyContent="space-between" mb={1}>
                    <Typography variant="h5">Movimentações</Typography>
                    <Button size="small">Ver extrato</Button>
                  </Stack>
                  <List disablePadding>
                    {transactions.map((item, index) => (
                      <Box key={item.name}>
                        <ListItem disableGutters>
                          <ListItemAvatar>
                            <Avatar sx={{ bgcolor: item.positive ? "rgba(34,197,94,.14)" : "rgba(56,189,248,.14)", color: item.positive ? "#22c55e" : "secondary.main" }}>
                              {item.positive ? <ArrowDownwardRoundedIcon /> : <ArrowUpwardRoundedIcon />}
                            </Avatar>
                          </ListItemAvatar>
                          <ListItemText primary={item.name} secondary={item.meta} />
                          <Typography fontFamily="Sora" fontWeight={800} color={item.positive ? "#22c55e" : "text.primary"}>{item.value}</Typography>
                        </ListItem>
                        {index < transactions.length - 1 && <Divider />}
                      </Box>
                    ))}
                  </List>
                </CardContent>
              </Card>

              <Card className="gdm-insights-card">
                <CardContent>
                  <SavingsRoundedIcon color="secondary" />
                  <Typography variant="h5" mt={1}>Meta de reserva</Typography>
                  <Typography color="text.secondary" mb={2}>R$ 7.200,00 de R$ 10.000,00 guardados.</Typography>
                  <LinearProgress variant="determinate" value={72} sx={{ height: 10, borderRadius: 999 }} />
                  <Typography variant="body2" color="text.secondary" mt={2}>Você está a 28% da meta financeira definida para este ciclo.</Typography>
                </CardContent>
              </Card>

              <Card className="gdm-card-status">
                <CardContent>
                  <CreditCardRoundedIcon color="secondary" />
                  <Typography variant="h5" mt={1}>Cartão virtual</Typography>
                  <Typography color="text.secondary">Final 2048 · Compras online ativas</Typography>
                  <Button variant="contained" sx={{ mt: 2 }}>Gerenciar cartão</Button>
                </CardContent>
              </Card>
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
''',
    'client/src/index.css': r'''/**
 * Filosofia visual GDM: Neo-Finance Editorial.
 * Tokens e camadas globais sustentam azul-marinho institucional, tipografia Sora/Source Sans 3,
 * monogramas GDM monumentais, cartões translúcidos e movimentos precisos.
 */
@import url('https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700;800&family=Source+Sans+3:wght@400;500;600;700&display=swap');
@import "tailwindcss";
@import "tw-animate-css";

@custom-variant dark (&:is(.dark *));

@theme inline {
  --radius-sm: calc(var(--radius) - 4px);
  --radius-md: calc(var(--radius) - 2px);
  --radius-lg: var(--radius);
  --radius-xl: calc(var(--radius) + 4px);
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-card: var(--card);
  --color-card-foreground: var(--card-foreground);
  --color-popover: var(--popover);
  --color-popover-foreground: var(--popover-foreground);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-destructive: var(--destructive);
  --color-destructive-foreground: var(--destructive-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
}

:root {
  --radius: 0.75rem;
  --background: oklch(0.98 0.012 247);
  --foreground: oklch(0.18 0.035 251);
  --card: oklch(1 0 0);
  --card-foreground: oklch(0.18 0.035 251);
  --popover: oklch(1 0 0);
  --popover-foreground: oklch(0.18 0.035 251);
  --primary: oklch(0.28 0.105 257);
  --primary-foreground: oklch(0.98 0.012 247);
  --secondary: oklch(0.75 0.145 232);
  --secondary-foreground: oklch(0.18 0.035 251);
  --muted: oklch(0.94 0.018 247);
  --muted-foreground: oklch(0.46 0.035 251);
  --accent: oklch(0.91 0.055 232);
  --accent-foreground: oklch(0.18 0.035 251);
  --destructive: oklch(0.58 0.23 28);
  --destructive-foreground: oklch(0.98 0 0);
  --border: oklch(0.87 0.025 247);
  --input: oklch(0.87 0.025 247);
  --ring: oklch(0.75 0.145 232);
}

@layer base {
  * { @apply border-border outline-ring/50; }
  html { scroll-behavior: smooth; }
  body {
    @apply bg-background text-foreground;
    font-family: 'Source Sans 3', system-ui, sans-serif;
  }
  button:not(:disabled),
  [role="button"]:not([aria-disabled="true"]),
  [type="button"]:not(:disabled),
  [type="submit"]:not(:disabled),
  [type="reset"]:not(:disabled),
  a[href] { @apply cursor-pointer; }
}

@layer components {
  .container {
    width: 100%;
    margin-left: auto;
    margin-right: auto;
    padding-left: 1rem;
    padding-right: 1rem;
  }
  .flex { min-height: 0; min-width: 0; }
  @media (min-width: 640px) { .container { padding-left: 1.5rem; padding-right: 1.5rem; } }
  @media (min-width: 1024px) { .container { padding-left: 2rem; padding-right: 2rem; max-width: 1280px; } }
}

.gdm-page::before {
  content: "";
  position: fixed;
  inset: 0;
  pointer-events: none;
  background-image: linear-gradient(rgba(125, 211, 252, 0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(125, 211, 252, 0.035) 1px, transparent 1px);
  background-size: 64px 64px;
  mask-image: radial-gradient(circle at center, black, transparent 78%);
  z-index: 0;
}

.gdm-watermark {
  position: fixed;
  right: -8vw;
  top: 10vh;
  z-index: 0;
  font-family: 'Sora', sans-serif;
  font-size: clamp(9rem, 24vw, 28rem);
  line-height: .75;
  font-weight: 800;
  letter-spacing: -.12em;
  color: rgba(56, 189, 248, .075);
  transform: rotate(-7deg);
  pointer-events: none;
  user-select: none;
}

.dashboard-mark { left: -8vw; right: auto; top: 22vh; }

.gdm-mark {
  width: 52px;
  height: 52px;
  display: grid;
  place-items: center;
  border-radius: 18px;
  font-family: 'Sora', sans-serif;
  font-weight: 800;
  color: #eef7ff;
  background: linear-gradient(135deg, #021a3b, #082f63 55%, #38bdf8);
  box-shadow: 0 18px 40px rgba(8, 47, 99, .35), inset 0 1px 0 rgba(255,255,255,.18);
}

.gdm-mark.large { width: 68px; height: 68px; border-radius: 24px; }

.gdm-chip {
  width: fit-content;
  font-family: 'Sora', sans-serif !important;
  font-weight: 800 !important;
  border: 1px solid rgba(56, 189, 248, .32) !important;
  background: rgba(56, 189, 248, .10) !important;
  color: inherit !important;
}

.gdm-hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.95fr) minmax(320px, 1.05fr);
  gap: clamp(2rem, 5vw, 5rem);
  align-items: center;
}

.gdm-hero-copy { animation: gdmFadeUp .75s ease both; }
.gdm-hero-visual { min-height: 620px; position: relative; animation: gdmFadeIn .9s ease .1s both; }

.gdm-hero-image {
  position: absolute;
  inset: 3% -18% 6% 0;
  border-radius: 42px;
  background-size: cover;
  background-position: center;
  border: 1px solid rgba(125, 211, 252, .18);
  box-shadow: 0 40px 120px rgba(2, 11, 27, .46);
  overflow: hidden;
}

.gdm-hero-image::after,
.gdm-balance-card::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(120deg, transparent, rgba(125, 211, 252, .08), transparent);
  transform: translateX(-100%);
  animation: gdmSheen 7s ease-in-out infinite;
  pointer-events: none;
}

.gdm-floating-card {
  position: absolute;
  width: min(540px, 74vw);
  right: 2%;
  top: 18%;
  filter: drop-shadow(0 35px 60px rgba(0,0,0,.42));
  animation: gdmFloat 6s ease-in-out infinite;
}

.gdm-balance-preview {
  position: absolute;
  left: 0;
  bottom: 8%;
  width: min(320px, 78vw);
}

.gdm-mini-card { flex: 1; transition: transform .25s ease, border-color .25s ease; }
.gdm-mini-card:hover { transform: translateY(-5px); border-color: rgba(56,189,248,.42); }

.gdm-feature-strip {
  margin-top: 7rem;
  padding: clamp(2rem, 5vw, 4rem);
  border-radius: 36px;
  border: 1px solid rgba(56, 189, 248, .18);
  background: linear-gradient(135deg, rgba(8, 47, 99, .16), rgba(56, 189, 248, .08));
  backdrop-filter: blur(18px);
}

.gdm-dashboard {
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
}

.gdm-dashboard-shell {
  display: grid;
  grid-template-columns: 260px minmax(0, 1fr);
  gap: 1.5rem;
}

.gdm-sidebar,
.gdm-main-panel {
  border: 1px solid rgba(125, 211, 252, .16);
  background: rgba(4, 18, 40, .54);
  backdrop-filter: blur(22px);
  border-radius: 34px;
  box-shadow: 0 28px 90px rgba(0,0,0,.24);
}

.gdm-sidebar { padding: 1.2rem; min-height: calc(100vh - 4rem); }
.gdm-main-panel { padding: clamp(1rem, 3vw, 2rem); }

.gdm-sidebar .MuiButton-root {
  justify-content: flex-start;
  color: inherit;
  border-radius: 18px;
  padding: .85rem 1rem;
}
.gdm-sidebar .active-nav { background: rgba(56, 189, 248, .14); color: #7dd3fc; }
.gdm-secure-card { margin-top: auto; }

.gdm-dashboard-grid {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 1.2rem;
  margin-top: 1.5rem;
}

.gdm-balance-card { grid-column: span 8; position: relative; overflow: hidden; }
.gdm-actions-card { grid-column: span 4; }
.gdm-transactions-card { grid-column: span 7; }
.gdm-insights-card { grid-column: span 3; }
.gdm-card-status { grid-column: span 2; }

.gdm-dashboard-card-img {
  width: min(350px, 100%);
  object-fit: contain;
  filter: drop-shadow(0 24px 45px rgba(0,0,0,.32));
}

.gdm-action-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: .85rem;
}

.gdm-action-button {
  min-height: 76px;
  border-radius: 22px !important;
  background: linear-gradient(135deg, rgba(8,47,99,.18), rgba(56,189,248,.10)) !important;
  border: 1px solid rgba(125,211,252,.16) !important;
  color: inherit !important;
}

.gdm-action-button:hover { transform: translateY(-3px); }

@keyframes gdmFadeUp { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
@keyframes gdmFadeIn { from { opacity: 0; filter: blur(8px); } to { opacity: 1; filter: blur(0); } }
@keyframes gdmFloat { 0%, 100% { transform: translate3d(0,0,0) rotate(-2deg); } 50% { transform: translate3d(0,-16px,0) rotate(1deg); } }
@keyframes gdmSheen { 0%, 62% { transform: translateX(-120%); } 78%, 100% { transform: translateX(120%); } }

@media (max-width: 1100px) {
  .gdm-hero-grid, .gdm-dashboard-shell { grid-template-columns: 1fr; }
  .gdm-sidebar { min-height: auto; }
  .gdm-balance-card, .gdm-actions-card, .gdm-transactions-card, .gdm-insights-card, .gdm-card-status { grid-column: span 12; }
}

@media (max-width: 720px) {
  .gdm-hero-visual { min-height: 520px; }
  .gdm-hero-image { inset: 0 -30% 12% -20%; border-radius: 28px; }
  .gdm-floating-card { top: 26%; right: -8%; }
  .gdm-dashboard-topbar { align-items: flex-start !important; flex-direction: column !important; }
  .gdm-action-grid { grid-template-columns: 1fr; }
}
''',
    'client/index.html': r'''<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1" />
    <meta name="theme-color" content="#082f63" />
    <meta name="description" content="GDM Wallet: carteira digital em React, Vite e Material UI com temas claro e escuro." />
    <title>GDM Digital Wallet</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
    <script defer src="%VITE_ANALYTICS_ENDPOINT%/umami" data-website-id="%VITE_ANALYTICS_WEBSITE_ID%"></script>
  </body>
</html>
''',
}

for relative, content in files.items():
    path = root / relative
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content, encoding='utf-8')

print('GDM UI files written:', ', '.join(files.keys()))
