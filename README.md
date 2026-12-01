# VoiceAI Assistant

A voice assistant for the browser. You speak, it transcribes, answers with the LLM you choose, and reads the answer back.

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

## Live demo

Live deployment: [voice-ai-assistant-theta.vercel.app](https://voice-ai-assistant-theta.vercel.app/)

![Walkthrough of the voice interface and the System Core settings dialog](docs/media/demo.gif)

[Watch the MP4 walkthrough](docs/media/demo.mp4)

## Screenshots

| System Core settings | Voice interface |
| :---: | :---: |
| ![System Core dialog with provider, API key, and model fields for the LLM and STT stages](docs/media/screenshot-desktop.png) | ![Idle voice interface with the microphone button and settings icon](docs/media/screenshot-interactive.png) |

## Why this exists

Voice assistants feel robotic when each reply takes seconds to arrive. This project keeps the pipeline short, with a response time target under 500 ms, and uses a bring-your-own-key (BYOK) model. You can connect a different provider for each stage (speech to text, LLM, and text to speech) and your keys never reach a server database.

## Features

- Bring your own keys: no server-side key storage. Keys stay in your browser's `localStorage` and are used only for the duration of a request.
- Mixed providers: pick a different provider for each stage, for example OpenAI for speech to text, Anthropic for the LLM, and ElevenLabs for text to speech.
- Local models: Ollama, LM Studio, or a custom Whisper endpoint work through OpenAI-compatible API routes.
- Interface: glassmorphism styling with an emerald accent, animated transitions, and a real-time waveform.
- Interruption: click the microphone while the assistant is speaking to stop playback and start a new recording.

## Quick start

### Prerequisites

- Node.js 20.x or later
- npm or yarn
- API keys for your preferred LLM, speech-to-text, and text-to-speech providers

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/GaneshArwan/VoiceAIAssistant.git
   cd VoiceAIAssistant
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

### 1. Configure providers (System Core)

On the first visit, the System Core dialog asks for your API providers. Set at least one provider for each of the three pipeline stages:

- Intelligence (LLM): the reasoning engine, for example GPT-5.2 Mini or Claude.
- Perception (STT): transcribes your voice, for example Whisper.
- Synthesis (TTS): speaks the answer, for example OpenAI TTS or ElevenLabs.

### 2. The three-stage pipeline

1. **Listening:** tap the microphone button to record. The browser captures WebM audio.
2. **Thinking:** when recording stops, the app sends the audio blob to the Perception API. The transcript goes to the Intelligence API together with the last 10 conversation turns.
3. **Speaking:** the response goes to the Synthesis API, which streams an MP3 buffer back to the browser and plays it automatically.

### 3. Interrupting the assistant

If the assistant is speaking and you want to interrupt, click the microphone button again. The Web Audio API stops the current playback so you can record a new message immediately.

## Supported providers

| Stage | Providers |
| :--- | :--- |
| Intelligence (LLM) | Google Gemini, OpenAI (GPT-4o/5.2), Anthropic Claude, Local (Ollama/LM Studio) |
| Perception (STT) | Google Gemini, OpenAI Whisper, Local (Whisper-compatible) |
| Synthesis (TTS) | Google Translate (free), Google Gemini, OpenAI TTS, ElevenLabs, Local |

## Tech stack

| Layer | Technology |
| :--- | :--- |
| Framework | Next.js 16 (App Router) |
| Styling | Tailwind CSS 4 |
| Animation | Framer Motion, CSS keyframes |
| Icons | Lucide React |

## Contributing

Contributions are welcome. To propose a change, fork the repository and open a pull request:

1. Fork the project.
2. Create a branch: `git checkout -b feature/<name>`.
3. Commit your changes: `git commit -m "<message>"`.
4. Push the branch: `git push origin feature/<name>`.
5. Open a pull request.

## License

Distributed under the MIT License. See [LICENSE](LICENSE) for details.
