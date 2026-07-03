import { useForm, Controller } from 'react-hook-form';
import { Button, TextField } from '@mui/material';
import { toast } from 'sonner';
import styles from './Contact.module.css';

interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function Contact() {
  const { control, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactForm>();

  const onSubmit = async (data: ContactForm) => {
    const response = await fetch('/api/enquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (response.ok) {
      reset();
      toast.success('Enquiry submitted successfully');
    } else {
      toast.error('Unable to send enquiry');
    }
  };

  return (
    <main className={styles.page}>
      <section className={styles.header}>
        <span>Contact</span>
        <h1>Send us an enquiry about your AI initiative.</h1>
        <p>Our team will respond quickly with next steps and a tailored proposal.</p>
      </section>
      <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
        <div className={styles.fields}>
          <Controller
            name="name"
            control={control}
            defaultValue=""
            rules={{
              required: 'Name is required',
              maxLength: {
                value: 100,
                message: 'Name cannot exceed 100 characters',
              },
            }}
            render={({ field }) => (
              <TextField
                label="Name"
                fullWidth
                {...field}
                error={!!errors.name}
                helperText={errors.name?.message}
              />
            )}
          />
          <Controller
            name="email"
            control={control}
            defaultValue=""
            rules={{
              required: 'Email is required',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Please enter a valid email address',
              },
            }}
            render={({ field }) => (
              <TextField
                label="Email"
                type="email"
                fullWidth
                {...field}
                error={!!errors.email}
                helperText={errors.email?.message}
              />
            )}
          />
          <Controller
            name="subject"
            control={control}
            defaultValue=""
            rules={{
              required: 'Subject is required',
              maxLength: {
                value: 200,
                message: 'Subject cannot exceed 200 characters',
              },
            }}
            render={({ field }) => (
              <TextField
                label="Subject"
                fullWidth
                {...field}
                error={!!errors.subject}
                helperText={errors.subject?.message}
              />
            )}
          />
        </div>
        <Controller
          name="message"
          control={control}
          defaultValue=""
          rules={{
            required: 'Message is required',
            maxLength: {
              value: 2000,
              message: 'Message cannot exceed 2000 characters',
            },
          }}
          render={({ field }) => (
            <TextField
              label="Message"
              multiline
              minRows={6}
              fullWidth
              {...field}
              error={!!errors.message}
              helperText={errors.message?.message}
            />
          )}
        />
        <Button variant="contained" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Submitting...' : 'Submit enquiry'}
        </Button>
      </form>
    </main>
  );
}
