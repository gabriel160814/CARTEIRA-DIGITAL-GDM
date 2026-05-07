/**
 * Componente com modais para as ações da carteira.
 * Inclui Pix, Transferência, Pagamento e Gerenciamento de Cartão.
 */
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import {
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useState } from "react";

interface ActionModalsProps {
  onClose: () => void;
}

type ModalType = "pix" | "transfer" | "payment" | "card" | null;

export function ActionModals({ onClose }: ActionModalsProps) {
  const [activeModal, setActiveModal] = useState<ModalType>(null);
  const [formData, setFormData] = useState({
    pixKey: "",
    amount: "",
    recipientName: "",
    description: "",
  });

  const handleClose = () => {
    setActiveModal(null);
    setFormData({ pixKey: "", amount: "", recipientName: "", description: "" });
  };

  const handleSubmit = (type: ModalType) => {
    console.log(`${type} enviado:`, formData);
    handleClose();
  };

  const ModalHeader = ({ title }: { title: string }) => (
    <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", pb: 1 }}>
      <Typography variant="h6" sx={{ fontFamily: "Sora", fontWeight: 700 }}>
        {title}
      </Typography>
      <IconButton size="small" onClick={handleClose}>
        <CloseRoundedIcon />
      </IconButton>
    </DialogTitle>
  );

  return (
    <>
      {/* Modal Pix */}
      <Dialog open={activeModal === "pix"} onClose={handleClose} maxWidth="sm" fullWidth>
        <ModalHeader title="Enviar Pix" />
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
      <Dialog open={activeModal === "transfer"} onClose={handleClose} maxWidth="sm" fullWidth>
        <ModalHeader title="Transferência Bancária" />
        <DialogContent sx={{ pt: 2 }}>
          <Stack spacing={2}>
            <TextField
              fullWidth
              label="Nome do Beneficiário"
              placeholder="Digite o nome"
              value={formData.recipientName}
              onChange={(e) => setFormData({ ...formData, recipientName: e.target.value })}
            />
            <TextField
              fullWidth
              label="Banco"
              placeholder="Número do banco"
            />
            <TextField
              fullWidth
              label="Agência"
              placeholder="Número da agência"
            />
            <TextField
              fullWidth
              label="Conta"
              placeholder="Número da conta"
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
            <Button variant="contained" fullWidth sx={{ mt: 2 }} onClick={() => handleSubmit("transfer")}>
              Confirmar Transferência
            </Button>
          </Stack>
        </DialogContent>
      </Dialog>

      {/* Modal Pagamento */}
      <Dialog open={activeModal === "payment"} onClose={handleClose} maxWidth="sm" fullWidth>
        <ModalHeader title="Pagar Boleto" />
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
      <Dialog open={activeModal === "card"} onClose={handleClose} maxWidth="sm" fullWidth>
        <ModalHeader title="Gerenciar Cartão Virtual" />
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
            <Button variant="contained" fullWidth sx={{ mt: 1 }}>
              Fechar
            </Button>
          </Stack>
        </DialogContent>
      </Dialog>

      {/* Render dos botões de ação */}
      <Box sx={{ display: "contents" }}>
        {[
          { id: "pix", label: "Pix" },
          { id: "transfer", label: "Transferir" },
          { id: "payment", label: "Pagar" },
          { id: "card", label: "Cartão" },
        ].map((action) => (
          <Button
            key={action.id}
            onClick={() => setActiveModal(action.id as ModalType)}
            sx={{ display: "none" }}
            data-action={action.id}
          />
        ))}
      </Box>

      {/* Exportar função para abrir modal */}
      {typeof window !== "undefined" &&
        (window as any).openActionModal &&
        ((type: ModalType) => setActiveModal(type))}
    </>
  );
}

export function useActionModal() {
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  const openModal = (type: ModalType) => {
    setActiveModal(type);
  };

  const closeModal = () => {
    setActiveModal(null);
  };

  return { activeModal, openModal, closeModal };
}
