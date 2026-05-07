/**
 * Página Pagamento de Boleto - Pagar boletos e contas
 * Design: Destaque para leitura de código de barras
 */
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import CameraAltRoundedIcon from "@mui/icons-material/CameraAltRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";
import LightModeRoundedIcon from "@mui/icons-material/LightModeRounded";
import ReceiptLongRoundedIcon from "@mui/icons-material/ReceiptLongRounded";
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
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Stack,
  TextField,
  Typography,
  useTheme,
} from "@mui/material";
import { useState } from "react";
import { Link } from "wouter";

interface BoletoPayment {
  id: string;
  creditor: string;
  amount: number;
  dueDate: string;
  barcode: string;
  status: "paid" | "pending" | "overdue";
  paymentDate?: string;
}

const boletoHistory: BoletoPayment[] = [
  { id: "1", creditor: "Energia Eletrica", amount: 250.00, dueDate: "15/05/2026", barcode: "12345.67890 12345.678901 12345.678901 1 12345678901234", status: "pending" },
  { id: "2", creditor: "Internet Banda Larga", amount: 150.00, dueDate: "10/05/2026", barcode: "98765.43210 98765.432109 98765.432109 1 98765432109876", status: "paid", paymentDate: "08/05/2026" },
  { id: "3", creditor: "Agua e Esgoto", amount: 180.50, dueDate: "20/04/2026", barcode: "55555.55555 55555.555555 55555.555555 1 55555555555555", status: "paid", paymentDate: "18/04/2026" },
];

export default function PaymentPage({ mode, toggleMode }: { mode: "light" | "dark"; toggleMode: () => void }) {
  const theme = useTheme();
  const isDark = mode === "dark";
  const [barcode, setBarcode] = useState("");
  const [amount, setAmount] = useState("");
  const [dueDate, setDueDate] = useState("");

  const handlePayBoleto = () => {
    console.log("Boleto pago:", { barcode, amount, dueDate });
    setBarcode("");
    setAmount("");
    setDueDate("");
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default", color: "text.primary" }}>
      {/* Header */}
      <Box sx={{ bgcolor: "background.paper", borderBottom: `1px solid ${theme.palette.divider}`, py: 2, position: "sticky", top: 0, zIndex: 10 }}>
        <Container maxWidth="lg">
          <Stack direction="row" spacing={2} sx={{ alignItems: "center", justifyContent: "space-between" }}>
            <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
              <IconButton component={Link} href="/carteira" aria-label="Voltar">
                <ArrowBackRoundedIcon />
              </IconButton>
              <Box>
                <Typography variant="h5" sx={{ fontFamily: "Sora", fontWeight: 800 }}>
                  Pagar Boleto
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Contas e boletos
                </Typography>
              </Box>
            </Stack>
            <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
              <Chip label={isDark ? "Escuro" : "Claro"} variant="outlined" size="small" />
              <IconButton onClick={toggleMode} size="small" sx={{ border: `1px solid ${theme.palette.divider}` }}>
                {isDark ? <LightModeRoundedIcon /> : <DarkModeRoundedIcon />}
              </IconButton>
            </Stack>
          </Stack>
        </Container>
      </Box>

      {/* Main Content */}
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Stack spacing={3}>
          {/* Scanner de Código de Barras */}
          <Card sx={{ borderRadius: 3, border: `2px dashed ${theme.palette.primary.main}` }}>
            <CardContent>
              <Stack spacing={2} sx={{ textAlign: "center", py: 3 }}>
                <Box sx={{ fontSize: 48, color: "primary.main" }}>
                  <CameraAltRoundedIcon sx={{ fontSize: "inherit" }} />
                </Box>
                <Box>
                  <Typography variant="h6" sx={{ fontFamily: "Sora", fontWeight: 700 }}>
                    Escanear codigo de barras
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                    Aponte a camera para o codigo de barras do boleto
                  </Typography>
                </Box>
                <Button variant="outlined" startIcon={<CameraAltRoundedIcon />}>
                  Abrir camera
                </Button>
              </Stack>
            </CardContent>
          </Card>

          {/* Divider */}
          <Stack direction="row" spacing={2} sx={{ alignItems: "center" }}>
            <Divider sx={{ flex: 1 }} />
            <Typography variant="body2" color="text.secondary">
              ou
            </Typography>
            <Divider sx={{ flex: 1 }} />
          </Stack>

          {/* Formulário Manual */}
          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontFamily: "Sora", fontWeight: 700, mb: 2 }}>
                Digitar codigo de barras
              </Typography>

              <Stack spacing={2}>
                <Box>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontWeight: 600 }}>
                    Codigo de barras ou linha digitavel
                  </Typography>
                  <TextField
                    fullWidth
                    placeholder="12345.67890 12345.678901 12345.678901 1 12345678901234"
                    value={barcode}
                    onChange={(e) => setBarcode(e.target.value)}
                    size="small"
                  />
                </Box>

                <Box>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontWeight: 600 }}>
                    Valor
                  </Typography>
                  <TextField
                    fullWidth
                    type="number"
                    placeholder="0,00"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    size="small"
                    slotProps={{ input: { startAdornment: "R$ " } }}
                  />
                </Box>

                <Box>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontWeight: 600 }}>
                    Data de vencimento
                  </Typography>
                  <TextField
                    fullWidth
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    size="small"
                    slotProps={{ inputLabel: { shrink: true } }}
                  />
                </Box>

                {/* Resumo */}
                <Box sx={{ p: 2, bgcolor: "background.default", borderRadius: 1.5 }}>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    Resumo do pagamento
                  </Typography>
                  <Stack spacing={1}>
                    <Stack direction="row" sx={{ justifyContent: "space-between" }}>
                      <Typography variant="body2">Valor do boleto</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        R$ {amount || "0,00"}
                      </Typography>
                    </Stack>
                    <Stack direction="row" sx={{ justifyContent: "space-between" }}>
                      <Typography variant="body2">Multa (se atrasado)</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        R$ 0,00
                      </Typography>
                    </Stack>
                    <Divider />
                    <Stack direction="row" sx={{ justifyContent: "space-between" }}>
                      <Typography variant="body2" sx={{ fontWeight: 700 }}>
                        Total a pagar
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 700, color: "primary.main" }}>
                        R$ {amount || "0,00"}
                      </Typography>
                    </Stack>
                  </Stack>
                </Box>

                <Button variant="contained" size="large" fullWidth startIcon={<ReceiptLongRoundedIcon />} onClick={handlePayBoleto} sx={{ mt: 2 }}>
                  Confirmar Pagamento
                </Button>
              </Stack>
            </CardContent>
          </Card>

          {/* Histórico de Pagamentos */}
          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontFamily: "Sora", fontWeight: 700, mb: 2 }}>
                Historico de pagamentos
              </Typography>
              <List disablePadding>
                {boletoHistory.map((boleto, idx) => (
                  <Box key={boleto.id}>
                    <ListItem disableGutters sx={{ py: 1.5 }}>
                      <ListItemAvatar>
                        <Avatar
                          sx={{
                            bgcolor: boleto.status === "paid" ? "rgba(34,197,94,.14)" : "rgba(56,189,248,.14)",
                            color: boleto.status === "paid" ? "#22c55e" : "secondary.main",
                          }}
                        >
                          {boleto.status === "paid" ? <CheckCircleRoundedIcon /> : <ReceiptLongRoundedIcon />}
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={boleto.creditor}
                        secondary={
                          <Stack spacing={0.5}>
                            <Typography variant="caption" color="text.secondary">
                              Vencimento: {boleto.dueDate}
                            </Typography>
                            {boleto.paymentDate && (
                              <Typography variant="caption" color="text.secondary">
                                Pago em: {boleto.paymentDate}
                              </Typography>
                            )}
                          </Stack>
                        }
                      />
                      <Typography sx={{ fontFamily: "Sora", fontWeight: 700, color: boleto.status === "paid" ? "#22c55e" : "text.primary" }}>
                        R$ {boleto.amount.toFixed(2)}
                      </Typography>
                    </ListItem>
                    {idx < boletoHistory.length - 1 && <Divider />}
                  </Box>
                ))}
              </List>
            </CardContent>
          </Card>
        </Stack>
      </Container>
    </Box>
  );
}
