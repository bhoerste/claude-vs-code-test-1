// Listen for messages from popup
chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
  if (request.action === 'extractText') {
    try {
      // Extract text from page
      const extractedText = extractTextFromPage();

      // Send response back to popup
      sendResponse({ text: extractedText });
    } catch (error) {
      console.error('Text extraction error:', error);
      sendResponse({ error: error.message });
    }
  }

  // Return true to indicate async response
  return true;
});

// Function to extract text from the current page
function extractTextFromPage() {
  // Get all visible text from the page
  const bodyText = document.body.innerText;

  // Basic cleaning: remove excessive whitespace
  const cleanedText = bodyText
    .split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0)
    .join('\n');

  return cleanedText;
}
