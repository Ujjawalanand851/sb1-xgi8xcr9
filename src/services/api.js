import { parseIntent } from '../utils/parseIntent';

const MOCK_USER = {
  id: 'user-123',
  name: 'Ramesh Kumar',
  email: 'ramesh@voicebank.demo',
};

const MOCK_BALANCE = 12450;

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function login(username, password) {
  await delay(500);

  if (username === 'demo' || password === 'demo') {
    return {
      success: true,
      token: 'demo-token-' + Date.now(),
      user: MOCK_USER,
    };
  }

  if (username && password) {
    return {
      success: true,
      token: 'mock-token-' + Date.now(),
      user: { ...MOCK_USER, name: username },
    };
  }

  return {
    success: false,
    error: 'Invalid credentials',
  };
}

export async function command(token, text) {
  if (!token) {
    return {
      success: false,
      error: 'Unauthorized',
    };
  }

  await delay(800);

  const parsed = parseIntent(text);
  const { intent, entities } = parsed;

  switch (intent) {
    case 'check_balance':
      return {
        success: true,
        intent,
        reply: `Your current account balance is ₹${MOCK_BALANCE.toLocaleString('en-IN')}. Is there anything else I can help you with?`,
        requireOtp: false,
      };

    case 'transfer':
      if (entities.amount && entities.recipient) {
        return {
          success: true,
          intent,
          reply: `Transfer of ₹${entities.amount.toLocaleString('en-IN')} to ${entities.recipient} has been initiated. For security, please provide your one-time password to confirm this transaction.`,
          requireOtp: true,
          entities,
        };
      }
      return {
        success: true,
        intent: 'unknown',
        reply: "I couldn't understand the transfer details. Please say something like 'transfer 500 to Ramesh'.",
        requireOtp: false,
      };

    case 'transaction_history':
      return {
        success: true,
        intent,
        reply: `Your last three transactions are: ₹200 to Priya on 10th Jan, ₹1500 received from Ajay on 8th Jan, and ₹450 to SwiggyFood on 7th Jan. Would you like more details?`,
        requireOtp: false,
      };

    case 'help':
      return {
        success: true,
        intent,
        reply: `I can help you check your balance, transfer money, view transaction history, and more. Try saying "check balance" or "transfer 500 to Ramesh".`,
        requireOtp: false,
      };

    default:
      return {
        success: true,
        intent: 'unknown',
        reply: `I'm sorry, I didn't quite understand that. I can help you check your balance, transfer money, or view your transaction history. What would you like to do?`,
        requireOtp: false,
      };
  }
}

export async function confirmOtp(token, otp, transactionData) {
  if (!token) {
    return {
      success: false,
      error: 'Unauthorized',
    };
  }

  await delay(600);

  if (otp === '1234') {
    return {
      success: true,
      message: `Transaction successful! ₹${transactionData?.amount || 0} has been transferred to ${transactionData?.recipient || 'recipient'}.`,
      transactionId: 'TXN' + Date.now(),
    };
  }

  return {
    success: false,
    error: 'Invalid OTP. Please try again.',
  };
}
