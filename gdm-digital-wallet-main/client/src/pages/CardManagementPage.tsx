import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import BlockRoundedIcon from "@mui/icons-material/BlockRounded";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import DarkModeRoundedIcon from "@mui/icons-material/DarkModeRounded";
import DeleteRoundedIcon from "@mui/icons-material/DeleteRounded";
import LightModeRoundedIcon from "@mui/icons-material/LightModeRounded";
import LockRoundedIcon from "@mui/icons-material/LockRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import VisibilityOffRoundedIcon from "@mui/icons-material/VisibilityOffRounded";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  Stack,
  Typography,
  useTheme,
} from "@mui/material";
import { useState } from "react";
import { Link } from "wouter";
import { DynamicCard } from "../components/DynamicCard";

const cardDetails = {
  number: "5412 8765 4321 2048",
  cvv: "123",
  expiry: "12/26",
  holder: "Gabriel Silva",
  status: "active" as const,
  limit: 5000,
  used: 1250,
};

export default function CardManagementPage({ mode, toggleMode }: { mode: "light" | "dark"; toggleMode: () => void }) {
  const theme = useTheme();
  const isDark = mode === "dark";
  const [showCVV, setShowCVV] = useState(false);
  const [showNumber, setShowNumber] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const [openDialog, setOpenDialog] = useState<"block" | "delete" | null>(null);

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopied(type);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleBlockCard = () => {
    console.log("Cartao bloqueado");
    setOpenDialog(null);
  };

  const handleDeleteCard = () => {
    console.log("Cartao deletado");
    setOpenDialog(null);
  };

  const availableLimit = cardDetails.limit - cardDetails.used;
  const usagePercentage = (cardDetails.used / cardDetails.limit) * 100;

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default", color: "text.primary" }}>
      <Box sx={{ bgcolor: "background.paper", borderBottom: `1px solid ${theme.palette.divider}`, py: 2, position: "sticky", top: 0, zIndex: 10 }}>
        <Container maxWidth="lg">
          <Stack direction="row" spacing={2} sx={{ alignItems: "center", justifyContent: "space-between" }}>
            <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
              <IconButton component={Link} href="/carteira" aria-label="Voltar">
                <ArrowBackRoundedIcon />
              </IconButton>
              <Box>
                <Typography variant="h5" sx={{ fontFamily: "Sora", fontWeight: 800 }}>
                  Cartao Virtual
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  Gerenciamento completo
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

      <Container maxWidth="md" sx={{ py: 4 }}>
        <Stack spacing={3}>
          <Box>
            <DynamicCard sx={{ mb: 2 }} />
            <Stack direction="row" spacing={1} sx={{ justifyContent: "center", flexWrap: "wrap" }}>
              <Chip label={cardDetails.status === "active" ? "Ativo" : "Bloqueado"} color={cardDetails.status === "active" ? "success" : "error"} variant="outlined" />
              <Chip label={`Limite: R$ ${cardDetails.limit.toFixed(2)}`} variant="outlined" />
            </Stack>
          </Box>

          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontFamily: "Sora", fontWeight: 700, mb: 2 }}>
                Dados do cartao
              </Typography>
              <Stack spacing={2}>
                <Box>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontWeight: 600 }}>
                    Numero do cartao
                  </Typography>
                  <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                    <Box sx={{ p: 1.5, bgcolor: "background.default", borderRadius: 1, flex: 1, fontFamily: "monospace" }}>
                      <Typography variant="body2" sx={{ fontWeight: 600, letterSpacing: 2 }}>
                        {showNumber ? cardDetails.number : "•••• •••• •••• 2048"}
                      </Typography>
                    </Box>
                    <IconButton size="small" onClick={() => setShowNumber(!showNumber)}>
                      {showNumber ? <VisibilityOffRoundedIcon /> : <VisibilityRoundedIcon />}
                    </IconButton>
                    <IconButton size="small" onClick={() => handleCopy(cardDetails.number, "number")}>
                      <ContentCopyRoundedIcon />
                    </IconButton>
                  </Stack>
                  {copied === "number" && <Typography variant="caption" color="success.main" sx={{ mt: 1, display: "block" }}>Copiado!</Typography>}
                </Box>
                <Divider />
                <Box>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontWeight: 600 }}>
                    CVV
                  </Typography>
                  <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                    <Box sx={{ p: 1.5, bgcolor: "background.default", borderRadius: 1, flex: 1, fontFamily: "monospace" }}>
                      <Typography variant="body2" sx={{ fontWeight: 600, letterSpacing: 2 }}>
                        {showCVV ? cardDetails.cvv : "•••"}
                      </Typography>
                    </Box>
                    <IconButton size="small" onClick={() => setShowCVV(!showCVV)}>
                      {showCVV ? <VisibilityOffRoundedIcon /> : <VisibilityRoundedIcon />}
                    </IconButton>
                    <IconButton size="small" onClick={() => handleCopy(cardDetails.cvv, "cvv")}>
                      <ContentCopyRoundedIcon />
                    </IconButton>
                  </Stack>
                  {copied === "cvv" && <Typography variant="caption" color="success.main" sx={{ mt: 1, display: "block" }}>Copiado!</Typography>}
                </Box>
                <Divider />
                <Stack direction="row" spacing={2}>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontWeight: 600 }}>
                      Validade
                    </Typography>
                    <Box sx={{ p: 1.5, bgcolor: "background.default", borderRadius: 1 }}>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {cardDetails.expiry}
                      </Typography>
                    </Box>
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1, fontWeight: 600 }}>
                      Titular
                    </Typography>
                    <Box sx={{ p: 1.5, bgcolor: "background.default", borderRadius: 1 }}>
                      <Typography variant="body2" sx={{ fontWeight: 600 }}>
                        {cardDetails.holder}
                      </Typography>
                    </Box>
                  </Box>
                </Stack>
              </Stack>
            </CardContent>
          </Card>

          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontFamily: "Sora", fontWeight: 700, mb: 2 }}>
                Limite de credito
              </Typography>
              <Stack spacing={2}>
                <Box>
                  <Stack direction="row" sx={{ justifyContent: "space-between", mb: 1 }}>
                    <Typography variant="body2">Utilizado</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      R$ {cardDetails.used.toFixed(2)} de R$ {cardDetails.limit.toFixed(2)}
                    </Typography>
                  </Stack>
                  <Box sx={{ height: 8, bgcolor: "background.default", borderRadius: 4, overflow: "hidden" }}>
                    <Box
                      sx={{
                        height: "100%",
                        width: `${usagePercentage}%`,
                        bgcolor: usagePercentage > 80 ? "error.main" : "primary.main",
                        transition: "width 0.3s ease",
                      }}
                    />
                  </Box>
                </Box>
                <Stack direction="row" sx={{ justifyContent: "space-between" }}>
                  <Box>
                    <Typography variant="caption" color="text.secondary">
                      Disponivel
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 700, color: "success.main" }}>
                      R$ {availableLimit.toFixed(2)}
                    </Typography>
                  </Box>
                  <Box sx={{ textAlign: "right" }}>
                    <Typography variant="caption" color="text.secondary">
                      Utilizado
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>
                      {usagePercentage.toFixed(0)}%
                    </Typography>
                  </Box>
                </Stack>
              </Stack>
            </CardContent>
          </Card>

          <Card sx={{ borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" sx={{ fontFamily: "Sora", fontWeight: 700, mb: 2 }}>
                Acoes
              </Typography>
              <Stack spacing={1.5}>
                <Button variant="outlined" fullWidth startIcon={<RefreshRoundedIcon />} sx={{ justifyContent: "flex-start" }}>
                  Gerar novo numero
                </Button>
                <Button variant="outlined" fullWidth startIcon={<LockRoundedIcon />} sx={{ justifyContent: "flex-start" }}>
                  Alterar limite
                </Button>
                <Button
                  variant="outlined"
                  fullWidth
                  startIcon={<BlockRoundedIcon />}
                  onClick={() => setOpenDialog("block")}
                  sx={{ justifyContent: "flex-start", color: "warning.main", borderColor: "warning.main" }}
                >
                  Bloquear cartao
                </Button>
                <Button
                  variant="outlined"
                  fullWidth
                  startIcon={<DeleteRoundedIcon />}
                  onClick={() => setOpenDialog("delete")}
                  sx={{ justifyContent: "flex-start", color: "error.main", borderColor: "error.main" }}
                >
                  Desativar cartao
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </Stack>
      </Container>

      <Dialog open={openDialog === "block"} onClose={() => setOpenDialog(null)}>
        <DialogTitle>Bloquear cartao?</DialogTitle>
        <DialogContent>
          <Typography variant="body2" sx={{ mt: 2 }}>
            Voce tem certeza que deseja bloquear este cartao? Voce nao conseguira usar este cartao ate desbloquealo.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(null)}>Cancelar</Button>
          <Button onClick={handleBlockCard} variant="contained" color="warning">
            Bloquear
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={openDialog === "delete"} onClose={() => setOpenDialog(null)}>
        <DialogTitle>Desativar cartao?</DialogTitle>
        <DialogContent>
          <Typography variant="body2" sx={{ mt: 2 }}>
            Esta acao nao pode ser desfeita. O cartao sera permanentemente desativado.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(null)}>Cancelar</Button>
          <Button onClick={handleDeleteCard} variant="contained" color="error">
            Desativar
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
