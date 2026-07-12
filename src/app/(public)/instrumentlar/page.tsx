import { getInstrumentGroups } from '@/lib/data'
import { ALL_INSTRUMENTS } from '@/lib/instruments'
import InstrumentlarClient from './InstrumentlarClient'

export const metadata = {
  title: 'Islom moliya instrumentlari | islomoliya.uz',
  description:
    "Islom moliyasining barcha instrumentlari: Murabaha, Ijara, Mudaraba, Musharaka, Sukuk, Takaful, Vaqf va boshqalar — guruhlar bo'yicha tasnif va qisqacha ta'rif.",
}

export default async function InstrumentlarPage() {
  const groups = await getInstrumentGroups()
  return <InstrumentlarClient groups={groups} total={ALL_INSTRUMENTS.length} />
}
