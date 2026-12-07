import type { ReactNode } from 'react';

/** Section « plateau » transparente : le modèle 3D est visible derrière. Texte à gauche, modèle à droite. */
export function Stage({
  id,
  dark = false,
  children,
  className = '',
  align = 'center',
}: {
  id: string;
  dark?: boolean;
  children: ReactNode;
  className?: string;
  align?: 'center' | 'end';
}) {
  return (
    <section
      data-section={id}
      id={id}
      className={`relative z-10 flex min-h-svh ${align === 'end' ? 'items-end' : 'items-end md:items-center'} ${dark ? 'text-paper' : 'text-ink'} ${className}`}
    >
      <div className="container-site pb-16 pt-[48svh] md:pt-header md:pb-16">
        <div
          className={`max-w-xl rounded-2xl p-5 md:bg-transparent md:p-0 md:backdrop-blur-none ${dark ? 'bg-luxe/70' : 'bg-studio/75'} backdrop-blur-sm`}
        >
          {children}
        </div>
      </div>
    </section>
  );
}
