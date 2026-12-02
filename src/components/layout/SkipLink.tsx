/** Lien d'évitement : permet aux utilisateurs du clavier d'accéder directement au contenu. */
export function SkipLink() {
  return (
    <a
      href="#contenu"
      className="fixed top-4 left-4 z-[200] -translate-y-24 bg-wine px-5 py-3 text-[0.72rem] tracking-[0.18em] text-on-wine uppercase transition-transform duration-300 focus:translate-y-0"
    >
      Aller au contenu
    </a>
  )
}
