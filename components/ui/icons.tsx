import {
  Handshake,
  Repeat,
  ShoppingCart,
  Wrench,
  Ship,
  MessageSquare,
  Wallet,
  ShieldCheck,
  Landmark,
  AirVent,
  Refrigerator,
  Lightbulb,
  Monitor,
  Droplets,
  Fan,
  Snowflake,
  Tv,
  type LucideIcon,
} from 'lucide-react';

/** Un seul jeu d'icônes sur tout le site : Lucide, trait 1.5. */
export const tradeIcons: Record<string, LucideIcon> = {
  'Représentation commerciale': Handshake,
  Négoce: Repeat,
  Achat: ShoppingCart,
  Installation: Wrench,
  'Import-Export': Ship,
  Conseil: MessageSquare,
};

export const buyIcons = { credit: Wallet, insurance: ShieldCheck, bank: Landmark };

export const applianceIcons: Record<string, LucideIcon> = {
  clim: AirVent,
  frigo: Refrigerator,
  congel: Snowflake,
  pompe: Droplets,
  eclairage: Lightbulb,
  ordi: Monitor,
  tv: Tv,
  ventilo: Fan,
};

export const ICON_PROPS = { strokeWidth: 1.5, 'aria-hidden': true } as const;
