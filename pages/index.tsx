import { useState, useEffect } from 'react'
import { Calendar, momentLocalizer } from 'react-big-calendar'
import moment from 'moment'
import 'react-big-calendar/lib/css/react-big-calendar.css'
import Layout from '../components/Layout'
import { useUser } from '@supabase/auth-helpers-react'
import { useRouter } from 'next/router'

const localizer = momentLocalizer(moment)

export default function Home() {
  const user = useUser()
  const router = useRouter()
  const [events, setEvents] = useState([])

  useEffect(() => {
    if (!user) {
      router.push('/signin')
    }
  }, [user, router])

  if (!user) {
    return null
  }

  return (
    <Layout>
      <div className="p-4">
        <Calendar
          localizer={localizer}
          events={events}
          startAccessor="start"
          endAccessor="end"
          style={{ height: 'calc(100vh - 100px)' }}
          views={['month', 'week', 'day']}
          defaultView="month"
        />
      </div>
    </Layout>
  )
}
