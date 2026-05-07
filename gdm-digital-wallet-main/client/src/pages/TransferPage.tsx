/**
 * Página Transferência Bancária - Transferências entre contas
 * Design: Formulário com pré-preenchimento de dados bancários
 */
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";
import LightModeRoundedIcon from "@mui/icons-material/LightModeRounded";
import SendRoundedIcon from "@mui/icons-material/SendRounded";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Divider,
  FormControlLabel,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Radio,
  RadioGroup,
  Stack,
  TextField,
  Typography,
  useTheme,
} from "@mui/material";
import { useState } from "react";
import { Link } from "wouter";

interface SavedAccount {
  id: string;
  name: string;
  bank: string;
  agency: string;
  account: string;
  type: string;
}

const savedAccounts: SavedAccount[] = [
  { id: "1", name: "João Silva", bank: "001", agency: "1234", account: "567890-1", type: "Corrente" },
  { id: "2", name: "Maria Santos", bank: "033", agency: "5678", account: "123456-9", type: "Poupança" },
  { id: "3", name: "Pedro Costa", bank: "104", agency: "9999", account: "888777-0", type: "Corrente" },
];

export default function TransferPage({ mode, toggleMode }: { mode: "light" | "dark"; toggleMode: () => void }) {
  const theme = useTheme();
  const isDark = mode === "dark";
  const [selectedAccount, setSelectedAccount] = useState<string>("1");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [useNewAccount, setUseNewAccount] = useState(false);
  const [newBank, setNewBank] = useState("");
  const [newAgency, setNewAgency] = useState("");
  const [newAccount, setNewAccount] = useState("");
  const [newName, setNewName] = useState("");

  const handleTransfer = () => {
    console.log("Transferência realizada:", {
      account: useNewAccount ? { newBank, newAgency, newAccount, newName } : selectedAccount,
      amount,
      description,
    });
  };

  const account = savedAccounts.find((a) => a.id === selectedAccount);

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
                  Transferência
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Entre contas bancárias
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
          {/* Saldo */}
          <Card sx={{ borderRadius: 3, bgcolor: "primary.main", color: "primary.contrastText" }}>
            <CardContent>
              <Typography variant="body2" sx={{ opacity: 0.8 }}>
                Saldo disponível
              </Typography>
              <Typography variant="h3" sx={{ fontFamily: "Sora", fontWeight: 800, mt: 1 }}>
                R$ 18.420,90
              </Typography>
            </CardContent>
          </Card>

          {/* Seleção de Conta */}
          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontFamily: "Sora", fontWeight: 700, mb: 2 }}>
                Selecione o destinatário
              </Typography>

              <RadioGroup value={useNewAccount ? "new" : "saved"} onChange={(e) => setUseNewAccount(e.target.value === "new")}>
                <FormControlLabel value="saved" control={<Radio />} label="Contas salvas" />
              </RadioGroup>

              {!useNewAccount && (
                <List disablePadding sx={{ mt: 2 }}>
                  {savedAccounts.map((acc) => (
                    <ListItemButton
                      key={acc.id}
                      selected={selectedAccount === acc.id}
                      onClick={() => setSelectedAccount(acc.id)}
                      sx={{
                        borderRadius: 1.5,
                        mb: 1,
                        border: `1px solid ${selectedAccount === acc.id ? theme.palette.primary.main : theme.palette.divider}`,
                        bgcolor: selectedAccount === acc.id ? "rgba(8,47,99,0.08)" : "transparent",
                      }}
                    >
                      <ListItemText
                        primary={acc.name}
                        secondary={
                          <Stack spacing={0.5}>
                            <Typography variant="caption">{acc.bank} · Ag: {acc.agency} · Cc: {acc.account}</Typography>
                            <Typography variant="caption" color="text.secondary">
                              {acc.type}
                            </Typography>
                          </Stack>
                        }
                      />
                    </ListItemButton>
                  ))}
                </List>
              )}

              <Divider sx={{ my: 2 }} />

              <RadioGroup value={useNewAccount ? "new" : "saved"} onChange={(e) => setUseNewAccount(e.target.value === "new")}>
                <FormControlLabel value="new" control={<Radio />} label="Nova conta" />
              </RadioGroup>

              {useNewAccount && (
                <Stack spacing={2} sx={{ mt: 2 }}>
                  <TextField fullWidth label="Nome do beneficiário" placeholder="Digite o nome" value={newName} onChange={(e) => setNewName(e.target.value)} size="small" />
                  <TextField fullWidth label="Banco" placeholder="Código do banco" value={newBank} onChange={(e) => setNewBank(e.target.value)} size="small" />
                  <Stack direction="row" spacing={2} sx={{ display: "flex" }}>
                    <TextField fullWidth label="Agência" placeholder="Número" value={newAgency} onChange={(e) => setNewAgency(e.target.value)} size="small" />
                    <TextField fullWidth label="Conta" placeholder="Número-dígito" value={newAccount} onChange={(e) => setNewAccount(e.target.value)} size="small" />
                  </Stack>
                </Stack>
              )}
            </CardContent>
          </Card>

          {/* Dados da Transferência */}
          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontFamily: "Sora", fontWeight: 700, mb: 2 }}>
                Dados da transferência
              </Typography>

              <Stack spacing={2}>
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

                {/* Resumo */}
                <Box sx={{ p: 2, bgcolor: "background.default", borderRadius: 1.5 }}>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    Resumo
                  </Typography>
                  <Stack spacing={1}>
                    <Stack direction="row" sx={{ justifyContent: "space-between" }}>
                      <Typography variant="body2">Valor</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        R$ {amount || "0,00"}
                      </Typography>
                    </Stack>
                    <Stack direction="row" sx={{ justifyContent: "space-between" }}>
                      <Typography variant="body2">Taxa</Typography>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        Grátis
                      </Typography>
                    </Stack>
                    <Divider />
                    <Stack direction="row" sx={{ justifyContent: "space-between" }}>
                      <Typography variant="body2" sx={{ fontWeight: 700 }}>
                        Total
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 700, color: "primary.main" }}>
                        R$ {amount || "0,00"}
                      </Typography>
                    </Stack>
                  </Stack>
                </Box>

                <Button variant="contained" size="large" fullWidth startIcon={<SendRoundedIcon />} onClick={handleTransfer} sx={{ mt: 2 }}>
                  Confirmar Transferência
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </Stack>
      </Container>
    </Box>
  );
}
