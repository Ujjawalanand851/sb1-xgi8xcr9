export function parseIntent(text) {
  const lowerText = text.toLowerCase().trim();

  if (
    lowerText.includes('balance') ||
    lowerText.includes('check my account') ||
    lowerText.includes('how much')
  ) {
    return {
      intent: 'check_balance',
      entities: {},
    };
  }

  const transferMatch = lowerText.match(
    /transfer\s+(?:rupees?\s+)?(\d+)\s+(?:to|for)\s+(.+)/i
  );
  if (transferMatch) {
    return {
      intent: 'transfer',
      entities: {
        amount: parseInt(transferMatch[1], 10),
        recipient: transferMatch[2].trim(),
      },
    };
  }

  if (lowerText.includes('transfer') || lowerText.includes('send money')) {
    const amountMatch = lowerText.match(/(\d+)/);
    const recipientMatch = lowerText.match(/(?:to|for)\s+(\w+)/i);

    if (amountMatch && recipientMatch) {
      return {
        intent: 'transfer',
        entities: {
          amount: parseInt(amountMatch[1], 10),
          recipient: recipientMatch[1].trim(),
        },
      };
    }
  }

  if (
    lowerText.includes('transaction') ||
    lowerText.includes('statement') ||
    lowerText.includes('history')
  ) {
    return {
      intent: 'transaction_history',
      entities: {},
    };
  }

  if (lowerText.includes('help') || lowerText === 'what can you do') {
    return {
      intent: 'help',
      entities: {},
    };
  }

  return {
    intent: 'unknown',
    entities: {},
  };
}
