import { format } from 'date-fns/format'
import { tr } from 'date-fns/locale'
import { getTurkeyTime } from '@/lib/shared/utils'

export default function DateFormatter({ date }: { date: Date }) {
  const formattedDate = format(getTurkeyTime(date), "d MMMM yyyy - HH:mm", { locale: tr })
  
  return <time dateTime={date.toISOString()}>{formattedDate}</time>
}