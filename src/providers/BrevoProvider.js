/**
 * Updated by trungquandev.com's author on August 17 2023
 * YouTube: https://youtube.com/@trungquandev
 * "A bit of fragrance clings to the hand that gives flowers!"
 */
import { BrevoClient } from '@getbrevo/brevo'
import { env } from '~/config/environment'

const brevoClient = new BrevoClient({ apiKey: env.BREVO_API_KEY })

const sendEmail = async (recipientEmail, customSubject, customHtmlContent) => {
  const sendSmtpEmail = {
    sender: { email: env.ADMIN_EMAIL_ADDRESS, name: env.ADMIN_EMAIL_NAME },
    to: [{ email: recipientEmail }],
    subject: customSubject,
    htmlContent: customHtmlContent
  }

  //Gọi hành động gửi mail
  return brevoClient.transactionalEmails.sendTransacEmail(sendSmtpEmail)
}

export const BrevoProvider = {
  sendEmail
}