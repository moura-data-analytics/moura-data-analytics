// API Serverless Vercel para envio de emails
// Usa Resend como serviço de email

export default async function handler(req, res) {
  // Apenas aceita POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método não permitido' })
  }

  const { name, email, message } = req.body

  // Validação básica
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Todos os campos são obrigatórios' })
  }

  // Validação de email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Email inválido' })
  }

  try {
    // Envia email via Resend
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'contato@mouradataanalytics.com.br', // Você configurará isso no Resend
        to: 'isabella@mouradataanalytics.com.br', // Email que receberá as mensagens
        reply_to: email, // Email de quem enviou o formulário
        subject: `Novo contato do site - ${name}`,
        html: `
          <h2>Nova mensagem do formulário de contato</h2>
          <p><strong>Nome:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Mensagem:</strong></p>
          <p>${message.replace(/\n/g, '<br>')}</p>
          <hr>
          <p><small>Enviado via mouradataanalytics.com.br</small></p>
        `,
      }),
    })

    const data = await response.json()

    if (!response.ok) {
      console.error('Erro no Resend:', data)
      throw new Error(data.message || 'Erro ao enviar email')
    }

    return res.status(200).json({ 
      success: true, 
      message: 'Email enviado com sucesso!' 
    })

  } catch (error) {
    console.error('Erro ao enviar email:', error)
    return res.status(500).json({ 
      error: 'Erro ao enviar mensagem. Tente novamente.' 
    })
  }
}
