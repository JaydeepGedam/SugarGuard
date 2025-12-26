# 🛡️ SugarGuard

**Your AI-Powered Sugar Detection Companion**

SugarGuard is an intelligent web application that helps you identify hidden sugars in food products by analyzing ingredient labels using advanced AI technology. Simply scan a product label or paste the ingredients list, and get instant insights about sugar content.

## ✨ Features

- 🔍 **Smart Ingredient Analysis** - AI-powered detection of sugar and sugar aliases
- 📸 **Image Scanning** - Upload photos of ingredient labels for instant analysis
- 💬 **AI Chat Assistant** - Get personalized advice about sugar-free living
- 🎨 **Modern UI** - Beautiful, responsive design with dark mode
- ⚡ **Real-time Results** - Instant feedback on sugar content
- 🍬 **Comprehensive Detection** - Identifies 50+ types of sugars and sweeteners

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- OpenAI API key

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repository-url>
   cd SugarGuard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Copy the example environment file:
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your OpenAI API key:
   ```env
   VITE_OPENAI_API_KEY=sk-your-actual-api-key-here
   ```
   
   Get your API key from [OpenAI Platform](https://platform.openai.com/api-keys)

4. **Start the development server**
   ```bash
   npm run dev
   ```
   
   The app will be available at `http://localhost:8080`

## 🛠️ Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **UI Components**: shadcn/ui + Radix UI
- **Styling**: Tailwind CSS
- **AI Integration**: OpenAI GPT-4o-mini
- **Routing**: React Router
- **State Management**: React Hooks
- **Icons**: Lucide React

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔒 Security & Privacy

- **Local Storage**: API keys are stored securely in environment variables
- **No Data Collection**: Your ingredient scans are processed directly through OpenAI's API
- **Privacy First**: No user data is stored on external servers

## 📱 Usage

### Scanning Ingredients

1. Click the **"Scan Label"** button on the home page
2. Upload a photo of the ingredient label
3. Wait for AI analysis (usually 2-3 seconds)
4. Review the results showing detected sugars

### Text Analysis

1. Copy the ingredients list from a product
2. Paste it into the text input field
3. Click **"Analyze"**
4. Get instant feedback on sugar content

### AI Chat

1. Navigate to the **Chat** tab
2. Ask questions about sugar-free living, recipes, or nutrition
3. Get personalized advice from the AI assistant

## 🎯 Sugar Detection

SugarGuard can identify various types of sugars including:

- **Direct Sugars**: sugar, sucrose, glucose, fructose, dextrose, maltose, lactose
- **Syrups**: corn syrup, HFCS, maple syrup, agave syrup, rice syrup
- **Natural Sugars**: honey, molasses, fruit juice concentrate, date sugar
- **Sugar Alcohols**: maltitol, sorbitol, xylitol, erythritol
- **Hidden Sugars**: barley malt, cane juice, invert sugar, caramel

## 🌐 Deployment

### Build for Production

```bash
npm run build
```

The optimized files will be in the `dist` directory.

### Environment Variables for Production

Make sure to set the following environment variable in your hosting platform:

```
VITE_OPENAI_API_KEY=your-production-api-key
```

### Recommended Hosting Platforms

- Vercel
- Netlify
- GitHub Pages
- AWS Amplify

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Developer

**Jaydeep Nitin Gedam**

- GitHub: [@JaydeepGedam](https://github.com/JaydeepGedam)
- Project Link: [SugarGuard](https://github.com/JaydeepGedam/SugarGuard)

## 🙏 Acknowledgments

- OpenAI for providing the GPT API
- shadcn/ui for the beautiful component library
- The React and Vite communities

## 📞 Support

If you encounter any issues or have questions, please open an issue on GitHub.

---

**Made with ❤️ by Jaydeep Nitin Gedam**
