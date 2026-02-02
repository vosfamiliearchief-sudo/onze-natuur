import Button from '../components/Button'

interface Props {
  onContinue: () => void
}

export default function Welcome({ onContinue }: Props) {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-5"
      style={{
        backgroundImage: "url('/bg.jpg')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-6 bg-white/80 backdrop-blur-sm rounded-2xl py-6 px-4 shadow-sm">
          <h1 className="text-4xl font-bold text-[var(--color-dark-green)] mb-2">Onze Natuur</h1>
          <div className="w-16 h-1 bg-[var(--color-green)] mx-auto mt-3 rounded-full" />
        </div>

        <div className="card bg-white border border-[var(--color-green)]/20 shadow-sm p-6 space-y-4 text-[var(--color-dark-green)]">
          <p className="font-semibold leading-relaxed">
            Onze natuur staat onder druk. Biodiversiteit neemt af en leefgebieden verdwijnen.
          </p>

          <p className="leading-relaxed">
            Maar herstel is mogelijk. Als veel mensen iets kleins doen, maken we samen een groot verschil.
          </p>

          <p className="leading-relaxed">
            Met Onze Natuur delen we kennis en ervaring uit de praktijk van natuurontwikkeling. We helpen je op weg met tips en haalbare acties en belonen jouw inzet.
          </p>

          <p className="leading-relaxed">
            Zo geven we samen de natuur een zetje in de rug.
          </p>

          <p className="font-semibold italic text-[var(--color-green)] text-lg text-center pt-2">
            Doe iets kleins, maak verschil.
          </p>

          <Button onClick={onContinue} className="w-full mt-4">
            Aan de slag
          </Button>
        </div>
      </div>
    </div>
  )
}
