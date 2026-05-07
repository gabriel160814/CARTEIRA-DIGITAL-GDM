/**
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
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  LinearProgress,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Stack,
  TextField,
  Tooltip,
  Typography,
  useTheme,
} from "@mui/material";
import { Link } from "wouter";
import { CARD_COLOR_PALETTE, useCardColor } from "../contexts/CardColorContext";
import { DynamicCard } from "../components/DynamicCard";
import { useState } from "react";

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
  const { selectedColor, setSelectedColor } = useCardColor();
  const [activeModal, setActiveModal] = useState<"pix" | "transfer" | "payment" | "card" | null>(null);
  const [formData, setFormData] = useState({
    pixKey: "",
    amount: "",
    recipientName: "",
    description: "",
  });

  const handleModalClose = () => {
    setActiveModal(null);
    setFormData({ pixKey: "", amount: "", recipientName: "", description: "" });
  };

  const handleSubmit = (type: string) => {
    console.log(`${type} enviado:`, formData);
    handleModalClose();
  };

  return (
    <Box className="gdm-page gdm-dashboard" sx={{ minHeight: "100vh", color: "text.primary", backgroundImage: `linear-gradient(120deg, ${isDark ? "rgba(2,11,27,.88)" : "rgba(244,248,253,.82)"}, ${isDark ? "rgba(2,11,27,.66)" : "rgba(255,255,255,.7)"}), url(${dashboardUrl})` }}>
      <Box className="gdm-watermark dashboard-mark" aria-hidden="true">GDM</Box>
      <Container maxWidth="xl" sx={{ py: { xs: 2, md: 4 }, position: "relative", zIndex: 1 }}>
        <Box className="gdm-dashboard-shell">
          <Box className="gdm-sidebar">
            <Stack spacing={4} sx={{ height: "100%" }}>
              <Stack spacing={1}>
                <Box className="gdm-mark large">GDM</Box>
                <Typography sx={{ fontFamily: "Sora", fontWeight: 800 }}>Wallet</Typography>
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
                  <Typography sx={{ fontFamily: "Sora", fontWeight: 800, mt: 1 }}>Ambiente seguro</Typography>
                  <Typography variant="body2" color="text.secondary">Sessão protegida visualmente para operações de carteira.</Typography>
                </CardContent>
              </Card>
            </Stack>
          </Box>

          <Box className="gdm-main-panel">
            <Stack direction="row" spacing={2} className="gdm-dashboard-topbar" sx={{ alignItems: "center", justifyContent: "space-between" }}>
              <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                <IconButton component={Link} href="/" aria-label="Voltar para tela inicial"><ArrowBackRoundedIcon /></IconButton>
                <Box>
                  <Typography variant="h4">Carteira GDM</Typography>
                  <Typography color="text.secondary">Bem-vindo de volta, Gabriel.</Typography>
                </Box>
              </Stack>
              <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                <Chip label={isDark ? "Tema escuro" : "Tema claro"} variant="outlined" />
                <IconButton onClick={toggleMode} aria-label="Alternar tema claro e escuro" sx={{ border: `1px solid ${theme.palette.divider}` }}>
                  {isDark ? <LightModeRoundedIcon /> : <DarkModeRoundedIcon />}
                </IconButton>
              </Stack>
            </Stack>

            <Box className="gdm-dashboard-grid">
              <Card className="gdm-balance-card">
                <CardContent>
                  <Stack direction={{ xs: "column", md: "row" }} spacing={3} sx={{ justifyContent: "space-between" }}>
                    <Stack spacing={1.4}>
                      <Typography variant="overline" color="text.secondary">Saldo total</Typography>
                      <Typography variant="h2">R$ 18.420,90</Typography>
                      <Stack direction="row" spacing={1} sx={{ flexWrap: "wrap" }}>
                        <Chip color="secondary" label="+ R$ 2.040,00 no mês" />
                        <Chip variant="outlined" label="Limite: R$ 8.500,00" />
                      </Stack>
                    </Stack>
                    <DynamicCard className="gdm-dashboard-card-img" />
                  </Stack>
                </CardContent>
              </Card>

              <Card className="gdm-actions-card">
                <CardContent>
                  <Typography variant="h5" sx={{ mb: 2 }}>Ações rápidas</Typography>
                  <Box className="gdm-action-grid">
                    {[
                      { icon: <PixRoundedIcon />, label: "Pix", href: "/pix" },
                      { icon: <SendRoundedIcon />, label: "Transferir", href: "/transferir" },
                      { icon: <PaymentsRoundedIcon />, label: "Pagar", href: "/pagar" },
                      { icon: <AddCardRoundedIcon />, label: "Cartão", href: "/cartao" },
                    ].map((action) => (
                      <Button
                        key={action.label}
                        className="gdm-action-button"
                        startIcon={action.icon}
                        component={Link}
                        href={action.href}
                      >
                        {action.label}
                      </Button>
                    ))}
                  </Box>
                </CardContent>
              </Card>

              <Card className="gdm-transactions-card">
                <CardContent>
                  <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between", mb: 1 }}>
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
                          <Typography color={item.positive ? "#22c55e" : "text.primary"} sx={{ fontFamily: "Sora", fontWeight: 800 }}>{item.value}</Typography>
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
                  <Typography variant="h5" sx={{ mt: 1 }}>Meta de reserva</Typography>
                  <Typography color="text.secondary" sx={{ mb: 2 }}>R$ 7.200,00 de R$ 10.000,00 guardados.</Typography>
                  <LinearProgress variant="determinate" value={72} sx={{ height: 10, borderRadius: 999 }} />
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>Você está a 28% da meta financeira definida para este ciclo.</Typography>
                </CardContent>
              </Card>

              <Card className="gdm-card-status">
                <CardContent>
                  <CreditCardRoundedIcon color="secondary" />
                  <Typography variant="h5" sx={{ mt: 1 }}>Cartão virtual</Typography>
                  <Typography color="text.secondary">Final 2048 · Compras online ativas</Typography>
                  <Stack spacing={1.2} sx={{ mt: 2 }}>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>Cor do cartão:</Typography>
                    <Stack direction="row" spacing={0.8} sx={{ flexWrap: "wrap" }}>
                      {CARD_COLOR_PALETTE.map((color) => (
                        <Tooltip key={color.name} title={color.name} placement="top">
                          <Box
                            onClick={() => setSelectedColor(color)}
                            sx={{
                              width: 36,
                              height: 36,
                              borderRadius: "50%",
                              backgroundColor: color.hex,
                              cursor: "pointer",
                              border: selectedColor.name === color.name ? `3px solid ${theme.palette.text.primary}` : `2px solid ${theme.palette.divider}`,
                              transition: "all 0.25s ease",
                              transform: selectedColor.name === color.name ? "scale(1.15)" : "scale(1)",
                              boxShadow: selectedColor.name === color.name ? `0 0 16px ${color.hex}88` : "none",
                              "&:hover": {
                                transform: "scale(1.1)",
                                boxShadow: `0 0 12px ${color.hex}66`,
                              },
                            }}
                          />
                        </Tooltip>
                      ))}
                    </Stack>
                  </Stack>
                </CardContent>
              </Card>
            </Box>
          </Box>
        </Box>
      </Container>

      {/* Modal Pix */}
      <Dialog open={activeModal === "pix"} onClose={handleModalClose} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", pb: 1 }}>
          <Typography variant="h6" sx={{ fontFamily: "Sora", fontWeight: 700 }}>
            Enviar Pix
          </Typography>
          <IconButton size="small" onClick={handleModalClose}>
            <CloseRoundedIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <Stack spacing={2}>
            <TextField
              fullWidth
              label="Chave Pix"
              placeholder="CPF, email ou telefone"
              value={formData.pixKey}
              onChange={(e) => setFormData({ ...formData, pixKey: e.target.value })}
            />
            <TextField
              fullWidth
              label="Valor"
              type="number"
              placeholder="R$ 0,00"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              slotProps={{ input: { startAdornment: "R$ " } }}
            />
            <TextField
              fullWidth
              label="Descrição (opcional)"
              placeholder="Motivo da transferência"
              multiline
              rows={2}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
            <Button variant="contained" fullWidth sx={{ mt: 2 }} onClick={() => handleSubmit("pix")}>
              Confirmar Pix
            </Button>
          </Stack>
        </DialogContent>
      </Dialog>

      {/* Modal Transferência */}
      <Dialog open={activeModal === "transfer"} onClose={handleModalClose} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", pb: 1 }}>
          <Typography variant="h6" sx={{ fontFamily: "Sora", fontWeight: 700 }}>
            Transferência Bancária
          </Typography>
          <IconButton size="small" onClick={handleModalClose}>
            <CloseRoundedIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <Stack spacing={2}>
            <TextField
              fullWidth
              label="Nome do Beneficiário"
              placeholder="Digite o nome"
              value={formData.recipientName}
              onChange={(e) => setFormData({ ...formData, recipientName: e.target.value })}
            />
            <TextField fullWidth label="Banco" placeholder="Número do banco" />
            <TextField fullWidth label="Agência" placeholder="Número da agência" />
            <TextField fullWidth label="Conta" placeholder="Número da conta" />
            <TextField
              fullWidth
              label="Valor"
              type="number"
              placeholder="R$ 0,00"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              slotProps={{ input: { startAdornment: "R$ " } }}
            />
            <Button variant="contained" fullWidth sx={{ mt: 2 }} onClick={() => handleSubmit("transfer")}>
              Confirmar Transferência
            </Button>
          </Stack>
        </DialogContent>
      </Dialog>

      {/* Modal Pagamento */}
      <Dialog open={activeModal === "payment"} onClose={handleModalClose} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", pb: 1 }}>
          <Typography variant="h6" sx={{ fontFamily: "Sora", fontWeight: 700 }}>
            Pagar Boleto
          </Typography>
          <IconButton size="small" onClick={handleModalClose}>
            <CloseRoundedIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <Stack spacing={2}>
            <TextField
              fullWidth
              label="Código do Boleto"
              placeholder="Código de barras ou linha digitável"
              value={formData.pixKey}
              onChange={(e) => setFormData({ ...formData, pixKey: e.target.value })}
            />
            <TextField
              fullWidth
              label="Valor"
              type="number"
              placeholder="R$ 0,00"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              slotProps={{ input: { startAdornment: "R$ " } }}
            />
            <TextField
              fullWidth
              label="Data de Vencimento"
              type="date"
              slotProps={{ inputLabel: { shrink: true } }}
            />
            <Button variant="contained" fullWidth sx={{ mt: 2 }} onClick={() => handleSubmit("payment")}>
              Confirmar Pagamento
            </Button>
          </Stack>
        </DialogContent>
      </Dialog>

      {/* Modal Cartão */}
      <Dialog open={activeModal === "card"} onClose={handleModalClose} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", pb: 1 }}>
          <Typography variant="h6" sx={{ fontFamily: "Sora", fontWeight: 700 }}>
            Gerenciar Cartão Virtual
          </Typography>
          <IconButton size="small" onClick={handleModalClose}>
            <CloseRoundedIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent sx={{ pt: 2 }}>
          <Stack spacing={2}>
            <Box sx={{ p: 2, bgcolor: "background.paper", borderRadius: 2, border: "1px solid", borderColor: "divider" }}>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                Cartão Virtual GDM
              </Typography>
              <Typography variant="h6" sx={{ fontFamily: "Sora", fontWeight: 700, mb: 2 }}>
                •••• •••• •••• 2048
              </Typography>
              <Stack direction="row" spacing={2} sx={{ fontSize: "0.875rem" }}>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Validade
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    12/26
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    CVV
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>
                    •••
                  </Typography>
                </Box>
              </Stack>
            </Box>
            <Button variant="outlined" fullWidth>
              Bloquear Cartão
            </Button>
            <Button variant="outlined" fullWidth color="error">
              Desativar Cartão
            </Button>
            <Button variant="contained" fullWidth sx={{ mt: 1 }} onClick={handleModalClose}>
              Fechar
            </Button>
          </Stack>
        </DialogContent>
      </Dialog>
    </Box>
  );
}
