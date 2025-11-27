const https = require('https');
const url = 'https://discord.com/api/webhooks/YOUR_WEBHOOK_ID/YOUR_WEBHOOK_TOKEN';

const embeds = [
  {
    title: 'Support',
    description: 'Relat\u00e9 seus problemas e receba suporte em tempo real.\n\nReport your issues and receive real-time support.',
    color: 3447003,
    thumbnail: { url: 'https://i.imgur.com/placeholder.png' }
  },
  {
    title: 'Bug Report',
    description: 'Encontrou um erro? Avise-nos para corrigirmos.\n\nFound a bug? Let us know so we can fix it.',
    color: 15158332,
    thumbnail: { url: 'https://i.imgur.com/placeholder.png' }
  },
  {
    title: 'Suggestion',
    description: 'Tem uma ideia? Compartilhe conosco!\n\nGot an idea? Share it with us!',
    color: 9807270,
    thumbnail: { url: 'https://i.imgur.com/placeholder.png' }
  }
];

const payload = {
  embeds: embeds,
  components: [{
    type: 1,
    components: [
      { type: 2, label: 'Open Ticket', style: 1, custom_id: 'support_ticket' }
    ]
  }]
};

const data = JSON.stringify(payload);
const options = {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': data.length
  }
};

const req = https.request(url, options, (res) => {
  console.log(`Embeds enviados com sucesso! Status: ${res.statusCode}`);
});

req.on('error', (error) => {
  console.error(`Erro ao enviar embeds: ${error.message}`);
});

req.write(data);
req.end();
