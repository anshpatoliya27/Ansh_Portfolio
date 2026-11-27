"use server";

export interface ContactState {
  success: boolean;
  message?: string;
  error?: string;
}

export async function sendContactEmail(formData: {
  name: string;
  email: string;
  message: string;
}): Promise<ContactState> {
  const { name, email, message } = formData;

  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return { success: false, error: "Please fill in all required fields." };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { success: false, error: "Please enter a valid email address." };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_EMAIL || "anshpatoliya8@gmail.com";

  if (!apiKey) {
    console.warn("RESEND_API_KEY is not configured in environment variables.");
    return {
      success: false,
      error: "Email service is temporarily unconfigured (RESEND_API_KEY is missing). Please reach out directly to anshpatoliya8@gmail.com.",
    };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "Portfolio Contact <onboarding@resend.dev>",
        to: [toEmail],
        reply_to: email,
        subject: `New Portfolio Message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      }),
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      console.error("Resend API error:", errData);
      return {
        success: false,
        error: "Failed to send message via email provider. Please contact anshpatoliya8@gmail.com directly.",
      };
    }

    return {
      success: true,
      message: "Thank you! Your message has been sent successfully. I will get back to you shortly.",
    };
  } catch (err) {
    console.error("Failed to send contact email:", err);
    return {
      success: false,
      error: "An unexpected network error occurred. Please reach out to anshpatoliya8@gmail.com directly.",
    };
  }
}
