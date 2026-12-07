import { create } from 'zustand';

export type Quality = 'high' | 'low' | 'static';

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

/**
 * État unique lu par le modèle dans useFrame.
 * Règle : chaque propriété n'est animée que par GSAP (timeline maîtresse ou viewer).
 */
export interface SceneState {
  rotY: number;
  camPos: Vec3;
  camTarget: Vec3;
  explode: number;
  door: number;
  roof: number;
  fanSpeed: number;
  screenOn: number;
  highlight: number;
  dim: number;
  /** Échelle du modèle (section « Achat serein », contact). */
  scale: number;
  /** Décalage horizontal du modèle à l'écran, en fraction de largeur (texte à gauche). */
  shiftX: number;
  /** Décalage vertical (fraction de hauteur), utilisé pour sortir le modèle de l'écran. */
  shiftY: number;
  /** Opacité des étiquettes de pièces. */
  labels: number;
}

export const initialSceneState = (): SceneState => ({
  rotY: -0.35,
  camPos: { x: 4.2, y: 2.3, z: 5.4 },
  camTarget: { x: 0, y: 0.75, z: 0 },
  explode: 0,
  door: 0,
  roof: 0,
  fanSpeed: 0,
  screenOn: 0,
  highlight: 0,
  dim: 0,
  scale: 1,
  shiftX: 0.22,
  shiftY: 0,
  labels: 0,
});

/** Objet mutable partagé par la timeline de l'accueil et la scène. */
export const homeSceneState: SceneState = initialSceneState();

interface SceneStore {
  activeSection: string;
  isRunning: boolean;
  quality: Quality;
  reducedMotion: boolean;
  /** Test de FPS en cours : rendu continu. */
  probing: boolean;
  /** Progression du chargement 3D (0–100). */
  loadProgress: number;
  loadActive: boolean;
  invalidate: () => void;
  setActiveSection: (id: string) => void;
  setRunning: (v: boolean) => void;
  setQuality: (q: Quality) => void;
  setReducedMotion: (v: boolean) => void;
  setInvalidate: (fn: () => void) => void;
  setProbing: (v: boolean) => void;
  setLoad: (progress: number, active: boolean) => void;
}

export const useSceneStore = create<SceneStore>((set) => ({
  activeSection: 'hero',
  isRunning: false,
  quality: 'high',
  reducedMotion: false,
  probing: true,
  loadProgress: 0,
  loadActive: true,
  invalidate: () => {},
  setActiveSection: (activeSection) => set({ activeSection }),
  setRunning: (isRunning) => set({ isRunning }),
  setQuality: (quality) => set({ quality }),
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
  setInvalidate: (invalidate) => set({ invalidate }),
  setProbing: (probing) => set({ probing }),
  setLoad: (loadProgress, loadActive) => set({ loadProgress, loadActive }),
}));
