import { useState, useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { Button, TextField, MenuItem, Select, InputLabel, FormControl } from '@mui/material';
import confetti from 'canvas-confetti';
import { toast } from 'sonner';
import styles from './Events.module.css';
import { events } from '../../data/siteData';

interface FormData {
  name: string;
  email: string;
  event: string;
}

export default function Events() {
  const [submitted, setSubmitted] = useState(false);
  const [eventsList, setEventsList] = useState(events);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch('/api/events');
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) setEventsList(data);
        }
      } catch (err) {
        console.error('Error fetching events from API', err);
      }
    };
    load();
  }, []);
  const { control, handleSubmit, reset } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    try {
      const response = await fetch('/api/registrations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSubmitted(true);
        reset();
        toast.success('Registration confirmed');
        confetti({ particleCount: 80, spread: 55, origin: { y: 0.7 } });
      } else {
        const errorData = await response.json();
        // Handle duplicate registration error
        if (response.status === 409) {
          toast.error(errorData.message || 'You have already registered for this event');
        } else {
          toast.error(errorData.message || 'Unable to register');
        }
      }
    } catch (error) {
      toast.error('An error occurred while registering');
      console.error('Registration error:', error);
    }
  };

  return (
    <main className={styles.page}>
      <section className={styles.header}>
        <span>Events</span>
        <h1>Join our upcoming AI leadership and technical sessions.</h1>
        <p>Register for an event to learn how enterprise teams deploy trusted AI systems.</p>
      </section>

      <section className={styles.grid}>
        {eventsList.map((event) => (
          <article key={event._id || event.id} className={styles.card}>
            <div>
              <strong>{event.date ? new Date(event.date).toLocaleDateString() : ''}</strong>
              <h2>{event.title}</h2>
              <p>{event.location}</p>
            </div>
            <p>{event.description}</p>
          </article>
        ))}
      </section>

      <section className={styles.registerSection}>
        <div>
          <span>Register</span>
          <h2>Save your spot for an upcoming event.</h2>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
          <Controller
            name="name"
            control={control}
            defaultValue=""
            rules={{ required: true }}
            render={({ field }) => <TextField label="Name" fullWidth {...field} />}
          />
          <Controller
            name="email"
            control={control}
            defaultValue=""
            rules={{ required: true }}
            render={({ field }) => <TextField label="Email" type="email" fullWidth {...field} />}
          />
          <Controller
            name="event"
            control={control}
            defaultValue=""
            rules={{ required: true }}
            render={({ field }) => (
              <FormControl fullWidth>
                <InputLabel id="event-select-label">Select event</InputLabel>
                <Select labelId="event-select-label" label="Select event" {...field}>
                  {eventsList.map((event) => (
                    <MenuItem key={event._id || event.id} value={event.title}>{event.title}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            )}
          />
          <Button variant="contained" type="submit">Register</Button>
          {submitted && <div className={styles.success}>Registration submitted successfully.</div>}
        </form>
      </section>
    </main>
  );
}

