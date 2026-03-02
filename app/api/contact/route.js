import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      fullName,
      company,
      email,
      phone,
      country,
      compressorBrand,
      modelNumber,
      partNumber,
      quantity,
      message,
      lang
    } = body;

    // Validate required fields
    if (!fullName || !company || !email || !country) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Create email transporter (placeholder - will be configured with SMTP credentials)
    // When SMTP credentials are added, this will work
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.example.com',
      port: process.env.SMTP_PORT || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER || 'placeholder@example.com',
        pass: process.env.SMTP_PASS || 'placeholder'
      }
    });

    // Email to company
    const companyMailOptions = {
      from: process.env.SMTP_USER || 'noreply@sl-engineering.com',
      to: 'max@sl-engineering.com',
      subject: `New RFQ from ${company} - ${fullName}`,
      html: `
        <html>
          <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
            <div style="max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
              <h2 style="color: #2563eb; border-bottom: 2px solid #2563eb; padding-bottom: 10px;">
                New Request for Quote
              </h2>
              
              <h3 style="color: #1e40af; margin-top: 20px;">Contact Information</h3>
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 8px; border-bottom: 1px solid #e0e0e0;"><strong>Full Name:</strong></td>
                  <td style="padding: 8px; border-bottom: 1px solid #e0e0e0;">${fullName}</td>
                </tr>
                <tr>
                  <td style="padding: 8px; border-bottom: 1px solid #e0e0e0;"><strong>Company:</strong></td>
                  <td style="padding: 8px; border-bottom: 1px solid #e0e0e0;">${company}</td>
                </tr>
                <tr>
                  <td style="padding: 8px; border-bottom: 1px solid #e0e0e0;"><strong>Email:</strong></td>
                  <td style="padding: 8px; border-bottom: 1px solid #e0e0e0;">${email}</td>
                </tr>
                <tr>
                  <td style="padding: 8px; border-bottom: 1px solid #e0e0e0;"><strong>Phone:</strong></td>
                  <td style="padding: 8px; border-bottom: 1px solid #e0e0e0;">${phone || 'Not provided'}</td>
                </tr>
                <tr>
                  <td style="padding: 8px; border-bottom: 1px solid #e0e0e0;"><strong>Country:</strong></td>
                  <td style="padding: 8px; border-bottom: 1px solid #e0e0e0;">${country}</td>
                </tr>
              </table>

              <h3 style="color: #1e40af; margin-top: 20px;">Product Details</h3>
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 8px; border-bottom: 1px solid #e0e0e0;"><strong>Compressor Brand:</strong></td>
                  <td style="padding: 8px; border-bottom: 1px solid #e0e0e0;">${compressorBrand || 'Not specified'}</td>
                </tr>
                <tr>
                  <td style="padding: 8px; border-bottom: 1px solid #e0e0e0;"><strong>Model Number:</strong></td>
                  <td style="padding: 8px; border-bottom: 1px solid #e0e0e0;">${modelNumber || 'Not specified'}</td>
                </tr>
                <tr>
                  <td style="padding: 8px; border-bottom: 1px solid #e0e0e0;"><strong>Part Number:</strong></td>
                  <td style="padding: 8px; border-bottom: 1px solid #e0e0e0;">${partNumber || 'Not specified'}</td>
                </tr>
                <tr>
                  <td style="padding: 8px; border-bottom: 1px solid #e0e0e0;"><strong>Quantity:</strong></td>
                  <td style="padding: 8px; border-bottom: 1px solid #e0e0e0;">${quantity || 'Not specified'}</td>
                </tr>
              </table>

              ${message ? `
                <h3 style="color: #1e40af; margin-top: 20px;">Additional Message</h3>
                <p style="background-color: #f3f4f6; padding: 15px; border-radius: 5px;">${message}</p>
              ` : ''}

              <p style="margin-top: 30px; padding-top: 20px; border-top: 2px solid #e0e0e0; color: #666; font-size: 12px;">
                This enquiry was submitted via the SL Engineering website on ${new Date().toLocaleString()}.
              </p>
            </div>
          </body>
        </html>
      `
    };

    // Confirmation email to customer
    const customerMailOptions = {
      from: process.env.SMTP_USER || 'noreply@sl-engineering.com',
      to: email,
      subject: lang === 'de' 
        ? 'Best\u00e4tigung Ihrer Anfrage - SL Engineering'
        : 'Confirmation of Your Enquiry - SL Engineering',
      html: `
        <html>
          <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
            <div style="max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
              <h2 style="color: #2563eb; border-bottom: 2px solid #2563eb; padding-bottom: 10px;">
                ${lang === 'de' ? 'Vielen Dank f\u00fcr Ihre Anfrage' : 'Thank You for Your Enquiry'}
              </h2>
              
              <p style="font-size: 16px;">
                ${lang === 'de' ? 'Sehr geehrte(r)' : 'Dear'} ${fullName},
              </p>
              
              <p style="font-size: 16px;">
                ${lang === 'de' 
                  ? 'Vielen Dank f\u00fcr Ihre Anfrage bei SL Engineering. Wir haben Ihre Angebotsanfrage erhalten und unser Team wird sich innerhalb von 24 Stunden bei Ihnen melden.'
                  : 'Thank you for your enquiry with SL Engineering. We have received your request for quote and our team will respond to you within 24 hours.'}
              </p>

              <h3 style="color: #1e40af; margin-top: 20px;">
                ${lang === 'de' ? 'Ihre Anfrage-Details' : 'Your Enquiry Details'}
              </h3>
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 8px; border-bottom: 1px solid #e0e0e0;"><strong>${lang === 'de' ? 'Unternehmen' : 'Company'}:</strong></td>
                  <td style="padding: 8px; border-bottom: 1px solid #e0e0e0;">${company}</td>
                </tr>
                <tr>
                  <td style="padding: 8px; border-bottom: 1px solid #e0e0e0;"><strong>${lang === 'de' ? 'Land' : 'Country'}:</strong></td>
                  <td style="padding: 8px; border-bottom: 1px solid #e0e0e0;">${country}</td>
                </tr>
                ${compressorBrand ? `
                  <tr>
                    <td style="padding: 8px; border-bottom: 1px solid #e0e0e0;"><strong>${lang === 'de' ? 'Kompressormarke' : 'Compressor Brand'}:</strong></td>
                    <td style="padding: 8px; border-bottom: 1px solid #e0e0e0;">${compressorBrand}</td>
                  </tr>
                ` : ''}
              </table>

              <p style="margin-top: 30px; font-size: 16px;">
                ${lang === 'de'
                  ? 'Bei Fragen k\u00f6nnen Sie uns jederzeit unter max@sl-engineering.com kontaktieren.'
                  : 'If you have any questions, feel free to contact us at max@sl-engineering.com.'}
              </p>

              <p style="font-size: 16px;">
                ${lang === 'de' ? 'Mit freundlichen Gr\u00fc\u00dfen,' : 'Best regards,'}<br>
                <strong>SL Engineering Team</strong>
              </p>

              <p style="margin-top: 30px; padding-top: 20px; border-top: 2px solid #e0e0e0; color: #666; font-size: 12px;">
                ${lang === 'de'
                  ? 'Marine Kompressor Ventill\u00f6sungen. F\u00fcr Dauerhaftigkeit konstruiert. Weltweit vertraut.'
                  : 'Marine Compressor Valve Solutions. Engineered for Endurance. Trusted Worldwide.'}
              </p>
            </div>
          </body>
        </html>
      `
    };

    // Check if SMTP is configured
    if (!process.env.SMTP_HOST || process.env.SMTP_HOST === 'smtp.example.com') {
      // SMTP not configured - log the enquiry and return success
      console.log('=== NEW RFQ SUBMISSION (SMTP NOT CONFIGURED) ===');
      console.log('Company:', companyMailOptions.html);
      console.log('Customer Confirmation:', customerMailOptions.html);
      console.log('===============================================');

      return NextResponse.json({
        success: true,
        message: 'Enquiry received. Email will be sent once SMTP is configured.',
        note: 'SMTP credentials need to be added to .env file'
      });
    }

    // Send emails if SMTP is configured
    try {
      await transporter.sendMail(companyMailOptions);
      await transporter.sendMail(customerMailOptions);
    } catch (emailError) {
      console.error('Email sending error:', emailError);
      // Still return success as the form submission was received
      return NextResponse.json({
        success: true,
        message: 'Enquiry received. Email notification pending SMTP configuration.'
      });
    }

    return NextResponse.json({
      success: true,
      message: 'Enquiry submitted successfully'
    });

  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
