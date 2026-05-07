/**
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
          <Stack direction="row" spacing={1.2} sx={{ alignItems: "center", flexGrow: 1 }}>
            <Box className="gdm-mark">GDM</Box>
            <Box>
              <Typography variant="subtitle1" sx={{ fontFamily: "Sora", fontWeight: 800, lineHeight: 1 }}>GDM Wallet</Typography>
              <Typography variant="caption" color="text.secondary">Carteira digital azul-marinho</Typography>
            </Box>
          </Stack>
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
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
                    <Typography sx={{ fontFamily: "Sora", fontWeight: 800 }}>{item.label}</Typography>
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
