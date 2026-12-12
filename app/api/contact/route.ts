import { Resend } from 'resend';
import { isMarket, markets } from '@/lib/markets';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const { name, email, product, message, country } = await request.json();
    // Which site the inquiry came from (only known country codes are used).
    const countryName = isMarket(country) ? markets[country].name : 'Unknown';

    if (!name || !email || !message) {
      return Response.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const response = await resend.emails.send({
      from: 'no-reply@estudiomalva.com',
      to: 'sales@estudiomalva.com',
      replyTo: email,
      subject: `New Contact Form Submission from ${name}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Country:</strong> ${countryName}</p>
        ${product ? `<p><strong>Product:</strong> ${product}</p>` : ''}
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
      `,
    });

    if (response.error) {
      console.error('Resend error:', response.error);
      return Response.json(
        { error: 'Failed to send email' },
        { status: 500 }
      );
    }

    return Response.json({ success: true, id: response.data?.id });
  } catch (error) {
    console.error('Contact form error:', error);
    return Response.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
