/**
 * Componente de cartão dinâmico que muda de cor baseado no contexto de cor selecionada.
 * Exibe diferentes imagens de cartão conforme a cor primária muda.
 */
import { Box, Skeleton } from "@mui/material";
import { useState } from "react";
import { CARD_COLOR_PALETTE, useCardColor } from "../contexts/CardColorContext";

// Mapeamento de cores para URLs de imagens do cartão
const CARD_IMAGES: Record<string, { original: string; compressed: string }> = {
  "Azul Marinho": {
    original: "https://d2xsxph8kpxj0f.cloudfront.net/310519663637916836/iRksETXWRjfckhMQdnwpuM/gdm-card-dynamic-navy-AUEV44N5c6WPj6zxSLpVM5.png",
    compressed: "https://d2xsxph8kpxj0f.cloudfront.net/310519663637916836/iRksETXWRjfckhMQdnwpuM/gdm-card-dynamic-navy-JND8P3TxFHkctxKezxi38T.webp",
  },
  "Violeta": {
    original: "https://d2xsxph8kpxj0f.cloudfront.net/310519663637916836/iRksETXWRjfckhMQdnwpuM/gdm-card-dynamic-violet-eQQwRFg9MJjugWrzTEh7sJ.png",
    compressed: "https://d2xsxph8kpxj0f.cloudfront.net/310519663637916836/iRksETXWRjfckhMQdnwpuM/gdm-card-dynamic-violet-iS5wgKnXKxkumtB4gznsiG.webp",
  },
  "Rosa": {
    original: "https://d2xsxph8kpxj0f.cloudfront.net/310519663637916836/iRksETXWRjfckhMQdnwpuM/gdm-card-dynamic-rose-C2wscu8NWXxpqFgiEd3NJx.png",
    compressed: "https://d2xsxph8kpxj0f.cloudfront.net/310519663637916836/iRksETXWRjfckhMQdnwpuM/gdm-card-dynamic-rose-aLfsqw9y7P3ywWbpd8UiZX.webp",
  },
};

// Fallback para cores não mapeadas
const DEFAULT_CARD_IMAGE = {
  original: "https://d2xsxph8kpxj0f.cloudfront.net/310519663637916836/iRksETXWRjfckhMQdnwpuM/gdm-card-dynamic-navy-AUEV44N5c6WPj6zxSLpVM5.png",
  compressed: "https://d2xsxph8kpxj0f.cloudfront.net/310519663637916836/iRksETXWRjfckhMQdnwpuM/gdm-card-dynamic-navy-JND8P3TxFHkctxKezxi38T.webp",
};

interface DynamicCardProps {
  className?: string;
  sx?: any;
}

export function DynamicCard({ className, sx }: DynamicCardProps) {
  const { selectedColor } = useCardColor();
  const [isLoading, setIsLoading] = useState(true);

  // Obter imagem baseada na cor selecionada
  const cardImage = CARD_IMAGES[selectedColor.name] || DEFAULT_CARD_IMAGE;

  return (
    <Box
      className={className}
      sx={{
        position: "relative",
        width: "100%",
        aspectRatio: "16 / 9",
        borderRadius: 3,
        overflow: "hidden",
        ...sx,
      }}
    >
      {isLoading && (
        <Skeleton
          variant="rectangular"
          width="100%"
          height="100%"
          sx={{ position: "absolute", top: 0, left: 0 }}
        />
      )}
      <Box
        component="img"
        src={cardImage.compressed}
        alt={`Cartão GDM - ${selectedColor.name}`}
        onLoad={() => setIsLoading(false)}
        sx={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transition: "opacity 0.4s ease-in-out",
          opacity: isLoading ? 0 : 1,
        }}
      />
    </Box>
  );
}
