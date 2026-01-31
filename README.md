# NeonCRM - Multi-Provider API Integration CRM

A modern, production-ready CRM system with dynamic multi-provider API integration and neon animated UI.

## 🚀 Features

- **Multi-Provider API Integration**: Dynamically switch between SendGrid, Gmail, Twilio, Firebase, and more
- **Local API Key Storage**: Secure client-side storage of API keys (never stored on servers)
- **Neon Animated UI**: Glassmorphism effects, animated backgrounds, and smooth transitions
- **Lead Management**: Complete CRUD operations with filtering and export capabilities
- **Task Center**: Dynamic task selection with provider switching
- **Real-time Dashboard**: Analytics and activity tracking
- **Authentication**: JWT-based auth with OAuth support
- **Export Functionality**: Excel/CSV export capabilities

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React, TailwindCSS, Framer Motion
- **Backend**: Next.js API Routes
- **Database**: In-memory (easily replaceable with MongoDB/PostgreSQL)
- **Authentication**: JWT + localStorage
- **Styling**: TailwindCSS with glassmorphism effects
- **Icons**: Lucide React
- **Animations**: Framer Motion

## 📦 Installation

1. Clone the repository:
\`\`\`bash
git clone <repository-url>
cd neoncrm
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Start the development server:
\`\`\`bash
npm run dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🔧 Configuration

### API Providers Supported

| Service | Providers | Free Tier |
|---------|-----------|-----------|
| Email | SendGrid, Gmail API, Mailgun | ✅ |
| SMS | Twilio, Gupshup, Textbelt | ✅ |
| Storage | Firebase, AWS S3, Supabase | ✅ |
| Calendar | Google Calendar, Outlook | ✅ |

### Setting Up API Keys

1. Navigate to the Tasks page
2. Select your desired task (Email, SMS, etc.)
3. Choose your preferred API provider
4. Enter your API key (stored locally in browser)
5. Execute tasks with dynamic provider switching

## 🎨 UI Features

- **Animated Backgrounds**: Floating gradient blobs and falling particles
- **Glassmorphism**: Backdrop blur effects with transparency
- **Smooth Transitions**: Framer Motion animations throughout
- **Responsive Design**: Mobile-first approach
- **Dark Theme**: Neon-inspired color scheme

## 🔐 Security

- API keys stored only in browser localStorage
- No server-side storage of sensitive credentials
- JWT-based authentication
- CORS protection on API routes

## 📱 Pages

- **Landing Page**: Hero section with feature showcase
- **Authentication**: Login/Register with OAuth options
- **Dashboard**: Analytics and quick actions
- **Leads**: Complete lead management with filtering
- **Tasks**: Multi-provider API task execution
- **Settings**: Profile and API key management

## 🚀 Deployment

### Vercel (Recommended)
\`\`\`bash
npm run build
# Deploy to Vercel
\`\`\`

### Docker
\`\`\`bash
docker build -t neoncrm .
docker run -p 3000:3000 neoncrm
\`\`\`

## 🧪 API Endpoints

- `GET /api/leads` - Fetch all leads
- `POST /api/leads` - Create new lead
- `PUT /api/leads` - Update lead
- `DELETE /api/leads` - Delete lead
- `POST /api/email/sendgrid` - Send email via SendGrid
- `POST /api/email/gmail` - Send email via Gmail API
- `POST /api/sms/twilio` - Send SMS via Twilio
- `POST /api/sms/gupshup` - Send SMS via Gupshup

## 🔄 Dynamic API Switching

The system automatically routes requests to the selected provider:

1. User selects task and provider in UI
2. API key is retrieved from localStorage
3. Request is routed to appropriate endpoint
4. Provider-specific logic handles the API call

## 📊 Analytics

- Lead conversion tracking
- Email/SMS delivery rates
- Activity timeline
- Performance metrics

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🆘 Support

For support, email support@neoncrm.com or create an issue on GitHub.
