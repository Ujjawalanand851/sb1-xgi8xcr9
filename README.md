# VoiceBank

A polished voice-first banking assistant demo built with React, featuring natural voice interaction, real-time waveform visualization, and secure OTP-based transaction confirmation.

## Features

- **Voice-First Interface**: Natural voice commands using Web Speech API
- **Real-Time Visualization**: Animated waveforms during listening and speaking
- **Secure Transactions**: OTP verification for money transfers
- **Text-to-Speech**: Automatic voice responses with customizable voices
- **Persistent Storage**: Chat sessions saved to localStorage
- **Accessibility**: Full ARIA support, keyboard navigation, focus management
- **Responsive Design**: Works on desktop and mobile devices
- **Glassmorphism UI**: Modern design with gradient accents and smooth animations

## Tech Stack

- **React 18** - UI framework
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **Web Speech API** - Voice recognition and synthesis
- **Web Audio API** - Waveform visualization
- **Vite** - Build tool
- **LocalStorage** - Data persistence

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## How to Use

### Login

1. Navigate to the app (you'll be redirected to `/login` if not authenticated)
2. Click **"Try Demo Account"** for instant access, or enter any username/password
3. You'll be redirected to the main chat interface

### Voice Commands

Try these sample commands:

- **"Check my balance"** - View your account balance
- **"Transfer 500 to Ramesh"** - Initiate a money transfer (requires OTP)
- **"Transfer rupees 1000 to Priya"** - Transfer with rupees prefix
- **"Show my transaction history"** - View recent transactions
- **"Help"** - Get list of available commands

### Using the Voice Interface

1. **Click the microphone button** (or press Space/Enter when focused) to start listening
2. The waveform will animate showing your voice input
3. Speak your command clearly
4. Your transcript appears in real-time (interim) then confirmed (final)
5. The assistant processes your command and responds
6. If **Auto-Speak** is enabled, the response is spoken aloud with animated waveform

### Text Input Fallback

If voice isn't available or preferred:
1. Type your command in the text input at the bottom
2. Press **Enter** or click the **Send button**

### OTP Confirmation Flow

When transferring money:
1. Say or type a transfer command
2. The assistant responds and opens the OTP modal
3. **Voice OTP**: Say the 4-digit code (e.g., "one two three four")
4. **Text OTP**: Type the code in the input field
5. The demo OTP is **1234**
6. Click **Confirm** to complete the transaction

### Voice Panel Controls

- **Auto-Speak**: Toggle automatic voice responses
- **Sound On/Muted**: Mute/unmute voice output
- **Visualize**: Show/hide waveform visualization (disable on low-power devices)

### Navigation

- **Home** (/) - Main chat interface
- **History** (/history) - View, rename, delete, or export past conversations
- **Settings** (/settings) - Customize appearance, voice, and accessibility
- **About** (/about) - Learn about the app and export current session
- **Logout** - Click the logout icon in the top-right corner

## Testing Guide

### Browser Compatibility

**Recommended**: Google Chrome (best Web Speech API support)
- Firefox: Limited speech recognition support
- Safari: Requires webkit prefixes, may have issues
- Edge: Good support (Chromium-based)

### Test Scenarios

#### 1. Voice Recognition
- Click microphone, say "check balance"
- Verify waveform animates
- Verify interim transcript shows
- Verify final transcript displays
- Verify assistant response appears

#### 2. Text Input
- Type "check balance" in text field
- Press Enter
- Verify response appears

#### 3. OTP Flow
- Say "transfer 500 to Ramesh"
- Verify OTP modal opens
- Say "1234" or type "1234"
- Click Confirm
- Verify success message

#### 4. Text-to-Speech
- Enable Auto-Speak toggle
- Send any command
- Verify assistant speaks the response
- Verify waveform animates during speech

#### 5. Session Management
- Create new conversation (sidebar button)
- Switch between sessions (click session in sidebar)
- Rename session (History page)
- Delete session (History page)
- Export session (History page)

#### 6. Settings
- Change font size and verify UI updates
- Enable high contrast and verify darker glass cards
- Change TTS voice and test voice output
- Toggle waveform and verify it shows/hides

#### 7. Accessibility
- Navigate using Tab key
- Verify focus indicators are visible
- Test screen reader with ARIA labels
- Use keyboard shortcuts (Enter/Space on mic button)
- Test Escape to close modal
- Verify focus trap in OTP modal

### Keyboard Shortcuts

- **Tab**: Navigate between elements
- **Enter/Space**: Toggle microphone (when focused)
- **Enter**: Send text message (in text input)
- **Escape**: Close OTP modal

## Accessibility Checklist

✅ All interactive elements have aria-labels
✅ Keyboard navigation fully supported
✅ Visible focus states (teal outline)
✅ Focus trap in modal dialogs
✅ ARIA live regions for dynamic updates
✅ High contrast mode available
✅ Font size adjustments (16px-18px)
✅ Minimum contrast ratios meet WCAG AA
✅ Screen reader compatible
✅ Alternative text input for voice commands

## LocalStorage Persistence

The app stores:
- **voicebank_sessions**: Array of conversation sessions
- **voicebank_current_session**: ID of active session
- **voicebank_token**: Authentication token (mock)
- **voicebank_user**: User profile data (mock)
- **voicebank_settings**: User preferences

## Mock API Responses

The app uses mock services (no backend required):

- **Balance**: ₹12,450
- **Demo OTP**: 1234
- **Transactions**: Sample transaction history
- **Intents**: check_balance, transfer, transaction_history, help, unknown

## Architecture

```
src/
├── routes/          # Page components (Home, Login, Settings, etc.)
├── components/      # Reusable UI components
│   ├── Sidebar/     # Chat session list
│   ├── Chat/        # Message display
│   ├── VoicePanel/  # Voice input controls
│   ├── WaveformCanvas/ # Audio visualization
│   └── OTPModal/    # Transaction confirmation
├── hooks/           # Custom React hooks
│   ├── useLocalSessions.js    # Session management
│   ├── useSpeechRecognition.js # Voice input
│   └── useSpeechSynthesis.js   # Voice output
├── services/        # API layer (mock)
└── utils/           # Helper functions
```

## Troubleshooting

### Microphone Not Working
- Check browser permissions (allow microphone access)
- Use Chrome for best compatibility
- Check system microphone settings
- Try HTTPS (required for some browsers)

### Speech Recognition Errors
- Ensure quiet environment
- Speak clearly and at moderate pace
- Check browser console for error messages
- Verify SpeechRecognition API support

### Audio Context Issues
- Browser may require user interaction to start audio
- Click page before starting voice interaction
- Check browser autoplay policies

### Waveform Not Showing
- Enable "Visualize" toggle
- Grant microphone permissions
- Check Web Audio API support

## Performance Notes

- Waveform rendering is throttled to 60fps
- Audio analyser stops when not in use
- Debounced localStorage saves (500ms)
- Only last 10 log entries retained

## Known Limitations

- Speech recognition requires internet (cloud-based)
- Browser support varies (Chrome recommended)
- No actual backend (mock API only)
- Single user session (no multi-user support)
- OTP is hardcoded (demo purposes only)

## Future Enhancements

- Light theme
- Multi-language support
- Voice biometrics
- Advanced transaction types
- Cloud synchronization
- Progressive Web App (PWA)

## License

This is a demo project for educational purposes.

---

**Note**: This is a demonstration application. The banking features, authentication, and transactions are simulated and not connected to real financial services.
