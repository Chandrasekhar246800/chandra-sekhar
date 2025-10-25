import { type NextRequest, NextResponse } from "next/server"
import nodemailer from "nodemailer"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, message } = body

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 })
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email format" }, { status: 400 })
    }

    // Get email configuration from environment variables
    const emailConfig = {
      service: process.env.EMAIL_SERVICE,
      host: process.env.EMAIL_HOST,
      port: parseInt(process.env.EMAIL_PORT || '587'),
      secure: process.env.EMAIL_SECURE === 'true',
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
      from: process.env.EMAIL_FROM,
      to: process.env.EMAIL_TO
    }

    // Check if email is configured
    if (!emailConfig.user || !emailConfig.pass || !emailConfig.from || !emailConfig.to) {
      console.error("Email configuration missing. Please check your environment variables.")
      return NextResponse.json({ 
        message: "Message received! I will get back to you soon." 
      }, { status: 200 })
    }

    try {
      // Create transporter
      const transporter = nodemailer.createTransport({
        ...(emailConfig.service ? { service: emailConfig.service } : {
          host: emailConfig.host,
          port: emailConfig.port,
          secure: emailConfig.secure,
        }),
        auth: {
          user: emailConfig.user,
          pass: emailConfig.pass,
        },
      })

      // Verify transporter configuration
      await transporter.verify()

      // Send email to yourself with the contact form data
      const mailOptions = {
        from: emailConfig.from,
        to: emailConfig.to,
        subject: `New Contact Form Submission from ${name}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #333; border-bottom: 2px solid #4CAF50; padding-bottom: 10px;">
              New Contact Form Submission
            </h2>
            <div style="background-color: #f9f9f9; padding: 20px; margin: 20px 0; border-radius: 8px;">
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>
            </div>
            <div style="background-color: #fff; padding: 20px; border-left: 4px solid #4CAF50; margin: 20px 0;">
              <h3 style="color: #333; margin-top: 0;">Message:</h3>
              <p style="line-height: 1.6;">${message.replace(/\n/g, '<br>')}</p>
            </div>
            <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; color: #666; font-size: 14px;">
              <p>This email was sent from your portfolio contact form.</p>
            </div>
          </div>
        `,
        text: `
New Contact Form Submission

Name: ${name}
Email: ${email}
Date: ${new Date().toLocaleString()}

Message:
${message}

---
This email was sent from your portfolio contact form.
        `
      }

      // Send the email to yourself
      await transporter.sendMail(mailOptions)
      
      // Send confirmation email to the user
      const confirmationMailOptions = {
        from: emailConfig.from,
        to: email, // Send to the user who submitted the form
        subject: "Thank you for your message!",
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <h2 style="color: #333; border-bottom: 2px solid #4CAF50; padding-bottom: 10px;">
              Thank You for Contacting Me!
            </h2>
            <div style="background-color: #f9f9f9; padding: 20px; margin: 20px 0; border-radius: 8px;">
              <p>Hi <strong>${name}</strong>,</p>
              <p>Thank you for reaching out through my portfolio website. I have received your message and will get back to you as soon as possible.</p>
            </div>
            <div style="background-color: #fff; padding: 20px; border-left: 4px solid #4CAF50; margin: 20px 0;">
              <h3 style="color: #333; margin-top: 0;">Your Message:</h3>
              <p style="line-height: 1.6; font-style: italic;">"${message.replace(/\n/g, '<br>')}"</p>
            </div>
            <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee; color: #666; font-size: 14px;">
              <p>Best regards,<br>Chandra Sekhar Reddy.M</p>
              <p><em>This is an automated confirmation email. Please do not reply to this email.</em></p>
            </div>
          </div>
        `,
        text: `
Hi ${name},

Thank you for reaching out through my portfolio website. I have received your message and will get back to you as soon as possible.

Your Message:
"${message}"

Best regards,
Chandra Sekhar Reddy.M

---
This is an automated confirmation email. Please do not reply to this email.
        `
      }

      // Send confirmation email to the user
      await transporter.sendMail(confirmationMailOptions)
      
      console.log("Emails sent successfully:", { name, email, timestamp: new Date().toISOString() })
      return NextResponse.json({ 
        message: "Message sent successfully! I will get back to you soon. A confirmation email has been sent to your inbox." 
      }, { status: 200 })

    } catch (emailError: unknown) {
      console.error("Email sending error:", emailError instanceof Error ? emailError.message : emailError)
      
      // Still return success to user, but log the error
      return NextResponse.json({ 
        message: "Message received! I will get back to you soon." 
      }, { status: 200 })
    }

  } catch (error: unknown) {
    console.error("Contact form error:", error)
    return NextResponse.json({ 
      error: "Failed to send message. Please try again." 
    }, { status: 500 })
  }
}
