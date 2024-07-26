import { useState, useEffect } from 'react'
import { Calendar, momentLocalizer } from 'react-big-calendar'
import moment from 'moment'
import 'react-big-calendar/lib/css/react-big-calendar.css'
import Layout from '../components/Layout'
import { useUser, useSupabaseClient } from '@supabase/auth-helpers-react'
import { useRouter } from 'next/router'

const localizer = momentLocalizer(moment)

export default function Home() {
  const user = useUser()
  const supabase = useSupabaseClient()
  const router = useRouter()
  const [events, setEvents] = useState([])

  useEffect(() => {
    if (!user) {
      router.push('/signin')
    } else {
      fetchEvents()
    }
  }, [user, router])

  const fetchEvents = async () => {
    const { data, error } = await supabase
      .from('events')
      .select('*')
      .eq('user_id', user.id)

    if (error) {
      console.error('Error fetching events:', error)
    } else {
      setEvents(data.map(event => ({
        ...event,
        start: new Date(event.start),
        end: new Date(event.end)
      })))
    }
  }

  const handleSelectSlot = ({ start, end }) => {
    router.push(`/create-event?start=${start.toISOString()}&end=${end.toISOString()}`)
  }

  const handleSelectEvent = (event) => {
    router.push(`/edit-event/${event.id}`)
  }

  if (!user) {
    return null
  }

  return (
    <Layout>
      <div className="h-[calc(100vh-100px)]">
        <Calendar
          localizer={localizer}
          events={events}
          startAccessor="start"
          endAccessor="end"
          style={{ height: '100%' }}
          views={['month', 'week', '
day']}
          defaultView="month"
          selectable
          onSelectSlot={handleSelectSlot}
          onSelectEvent={handleSelectEvent}
        />
      </div>
    </Layout>
  )
}
