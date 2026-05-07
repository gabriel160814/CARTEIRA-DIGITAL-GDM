/**
 * Contexto para gerenciar a cor do cartão e tema dinâmico.
 * Permite que a cor selecionada do cartão altere a paleta primária do site.
 */
import React, { ReactNode, createContext, useContext, useState } from "react";

export interface CardColor {
  name: string;
  hex: string;
  light: string;
  dark: string;
}

export const CARD_COLOR_PALETTE: CardColor[] = [
  { name: "Azul Marinho", hex: "#082f63", light: "#1b68ad", dark: "#021a3b" },
  { name: "Roxo", hex: "#7c3aed", light: "#a78bfa", dark: "#5b21b6" },
  { name: "Rosa", hex: "#ec4899", light: "#f472b6", dark: "#be185d" },
  { name: "Dourado", hex: "#d97706", light: "#f59e0b", dark: "#92400e" },
  { name: "Verde", hex: "#059669", light: "#10b981", dark: "#065f46" },
  { name: "Azul Ciano", hex: "#0891b2", light: "#06b6d4", dark: "#164e63" },
  { name: "Roxo Forte", hex: "#6d28d9", light: "#8b5cf6", dark: "#4c1d95" },
];

interface CardColorContextType {
  selectedColor: CardColor;
  setSelectedColor: (color: CardColor) => void;
}

const CardColorContext = createContext<CardColorContextType | undefined>(undefined);

export function CardColorProvider({ children }: { children: ReactNode }) {
  const [selectedColor, setSelectedColor] = useState<CardColor>(CARD_COLOR_PALETTE[0]);

  return (
    <CardColorContext.Provider value={{ selectedColor, setSelectedColor }}>
      {children}
    </CardColorContext.Provider>
  );
}

export function useCardColor() {
  const context = useContext(CardColorContext);
  if (!context) {
    throw new Error("useCardColor deve ser usado dentro de CardColorProvider");
  }
  return context;
}
