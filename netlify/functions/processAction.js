// Backend logic for ActFlow Intelligent Actions[span_4](start_span)[span_4](end_span)
exports.handler = async (event, context) => {
  // Ensure only POST requests are processed
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  try {
    const { amount } = JSON.parse(event.body);

    // Intelligent Action: Logic to trigger automated savings based on transaction value[span_5](start_span)[span_5](end_span)
    // Example: If a transaction exceeds ₦10,000, trigger a 10% auto-save workflow[span_6](start_span)[span_6](end_span)
    let actionResult = "No action triggered.";
    
    if (amount > 10000) {
      const savingsAmount = amount * 0.1;
      actionResult = `Intelligent Action Executed: ₦${savingsAmount} moved to Vault.`;
    }

    return {
      statusCode: 200,
      body: JSON.stringify({
        message: "Success",
        action: actionResult,
        timestamp: new Date().toISOString()
      }),
    };
  } catch (error) {
    return { statusCode: 500, body: JSON.stringify({ error: "Failed to process action" }) };
  }
};
