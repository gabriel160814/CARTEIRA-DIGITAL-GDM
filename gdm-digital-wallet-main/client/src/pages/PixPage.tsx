/**
 * Página Pix - Enviar e receber Pix com histórico
 * Design: Fluxo linear com destaque para o formulário principal
 */
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";
import LightModeRoundedIcon from "@mui/icons-material/LightModeRounded";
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
  Grid,
  IconButton,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
  useTheme,
} from "@mui/material";
import { useState } from "react";
import { Link } from "wouter";

interface PixTransaction {
  id: string;
  type: "sent" | "received";
  name: string;
  key: string;
  amount: number;
  date: string;
  status: "completed" | "pending" | "failed";
}

const pixTransactions: PixTransaction[] = [
  { id: "1", type: "sent", name: "João Silva", key: "123.456.789-00", amount: 150.00, date: "Hoje · 14:32", status: "completed" },
  { id: "2", type: "received", name: "Maria Santos", key: "joao@email.com", amount: 500.00, date: "Hoje · 10:15", status: "completed" },
  { id: "3", type: "sent", name: "Pedro Costa", key: "(11) 98765-4321", amount: 75.50, date: "Ontem · 18:42", status: "completed" },
  { id: "4", type: "received", name: "Ana Oliveira", key: "123.456.789-00", amount: 200.00, date: "Ontem · 09:20", status: "completed" },
];

type TabValue = "enviar" | "receber";

export default function PixPage({ mode, toggleMode }: { mode: "light" | "dark"; toggleMode: () => void }) {
  const theme = useTheme();
  const isDark = mode === "dark";
  const [tab, setTab] = useState<TabValue>("enviar");
  const [pixKey, setPixKey] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendPix = () => {
    console.log("Pix enviado:", { pixKey, amount, description });
    setPixKey("");
    setAmount("");
    setDescription("");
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
                  Pix
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Transferências instantâneas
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
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Stack direction={{ xs: "column", md: "row" }} spacing={3}>
          {/* Formulário */}
          <Box sx={{ flex: { xs: 1, md: 0.5 } }}>
            <Card sx={{ borderRadius: 3 }}>
              <CardContent>
                <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 3 }}>
                  <Tab label="Enviar Pix" value="enviar" />
                  <Tab label="Receber Pix" value="receber" />
                </Tabs>

                {tab === "enviar" ? (
                  <Stack spacing={2.5}>
                    <Box>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontWeight: 600 }}>
                        Chave Pix
                      </Typography>
                      <TextField
                        fullWidth
                        placeholder="CPF, email, telefone ou chave aleatória"
                        value={pixKey}
                        onChange={(e) => setPixKey(e.target.value)}
                        size="small"
                      />
                      <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: "block" }}>
                        Insira a chave Pix do destinatário
                      </Typography>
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
                        Descrição (opcional)
                      </Typography>
                      <TextField
                        fullWidth
                        placeholder="Motivo da transferência"
                        multiline
                        rows={3}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        size="small"
                      />
                    </Box>

                    <Button
                      variant="contained"
                      size="large"
                      fullWidth
                      startIcon={<SendRoundedIcon />}
                      onClick={handleSendPix}
                      sx={{ mt: 2 }}
                    >
                      Enviar Pix Agora
                    </Button>
                  </Stack>
                ) : (
                  <Stack spacing={2.5}>
                    <Box sx={{ p: 2, bgcolor: "background.default", borderRadius: 2, textAlign: "center" }}>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        Sua chave Pix
                      </Typography>
                      <Box sx={{ p: 2, bgcolor: "background.paper", borderRadius: 1.5, border: `1px solid ${theme.palette.divider}` }}>
                        <Typography variant="h6" sx={{ fontFamily: "Sora", fontWeight: 700, wordBreak: "break-all" }}>
                          gabriel.silva@email.com
                        </Typography>
                      </Box>
                      <Button
                        variant="outlined"
                        size="small"
                        startIcon={<ContentCopyRoundedIcon />}
                        onClick={() => handleCopy("gabriel.silva@email.com")}
                        sx={{ mt: 2 }}
                      >
                        {copied ? "Copiado!" : "Copiar Chave"}
                      </Button>
                    </Box>

                    <Divider />

                    <Box>
                      <Typography variant="body2" sx={{ fontWeight: 600, mb: 1.5 }}>
                        Suas chaves Pix
                      </Typography>
                      <Stack spacing={1}>
                        {["gabriel.silva@email.com", "(11) 98765-4321", "123.456.789-00"].map((key) => (
                          <Box
                            key={key}
                            sx={{
                              p: 1.5,
                              bgcolor: "background.default",
                              borderRadius: 1,
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                            }}
                          >
                            <Typography variant="body2">{key}</Typography>
                            <IconButton
                              size="small"
                              onClick={() => handleCopy(key)}
                              sx={{ color: "primary.main" }}
                            >
                              <ContentCopyRoundedIcon fontSize="small" />
                            </IconButton>
                          </Box>
                        ))}
                      </Stack>
                    </Box>
                  </Stack>
                )}
              </CardContent>
            </Card>
          </Box>

          {/* Histórico */}
          <Box sx={{ flex: { xs: 1, md: 0.5 } }}>
            <Card sx={{ borderRadius: 3 }}>
              <CardContent>
                <Typography variant="h6" sx={{ fontFamily: "Sora", fontWeight: 700, mb: 2 }}>
                  Histórico de Pix
                </Typography>
                <List disablePadding>
                  {pixTransactions.map((tx, idx) => (
                    <Box key={tx.id}>
                      <ListItem disableGutters sx={{ py: 1.5 }}>
                        <ListItemAvatar>
                          <Avatar
                            sx={{
                              bgcolor: tx.type === "sent" ? "rgba(56,189,248,.14)" : "rgba(34,197,94,.14)",
                              color: tx.type === "sent" ? "secondary.main" : "#22c55e",
                            }}
                          >
                            {tx.type === "sent" ? <SendRoundedIcon /> : <CheckCircleRoundedIcon />}
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                          primary={tx.name}
                          secondary={
                            <Stack spacing={0.5}>
                              <Typography variant="caption" color="text.secondary">
                                {tx.key}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {tx.date}
                              </Typography>
                            </Stack>
                          }
                        />
                        <Typography
                          sx={{
                            fontFamily: "Sora",
                            fontWeight: 700,
                            color: tx.type === "sent" ? "text.primary" : "#22c55e",
                          }}
                        >
                          {tx.type === "sent" ? "-" : "+"} R$ {tx.amount.toFixed(2)}
                        </Typography>
                      </ListItem>
                      {idx < pixTransactions.length - 1 && <Divider />}
                    </Box>
                  ))}
                </List>
              </CardContent>
            </Card>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}
