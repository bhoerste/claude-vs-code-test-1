// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
  const extractBtn = document.getElementById('extractBtn');
  const statusDiv = document.getElementById('status');
  const resultsDiv = document.getElementById('results');
  const extractedTextDiv = document.getElementById('extractedText');

  // Button click handler
  extractBtn.addEventListener('click', async function() {
    try {
      // Show loading status
      showStatus('Extracting text...', 'info');

      // Get the active tab
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

      // Check if tab is accessible
      if (!tab || tab.url.startsWith('chrome://') || tab.url.startsWith('chrome-extension://')) {
        showStatus('Cannot access this page. Try a regular website.', 'error');
        return;
      }

      // Inject content script
      await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        files: ['content.js']
      });

      // Send message to content script
      chrome.tabs.sendMessage(tab.id, { action: 'extractText' }, function(response) {
        if (chrome.runtime.lastError) {
          showStatus('Error: ' + chrome.runtime.lastError.message, 'error');
          return;
        }

        if (response && response.text) {
          // Display extracted text
          extractedTextDiv.textContent = response.text;
          resultsDiv.classList.add('show');
          showStatus('Text extracted successfully!', 'success');
        } else {
          showStatus('No text found on page.', 'error');
        }
      });

    } catch (error) {
      showStatus('Error: ' + error.message, 'error');
      console.error('Extraction error:', error);
    }
  });

  // Helper function to show status messages
  function showStatus(message, type) {
    statusDiv.textContent = message;
    statusDiv.className = 'status show ' + type;

    // Auto-hide success messages after 3 seconds
    if (type === 'success') {
      setTimeout(() => {
        statusDiv.classList.remove('show');
      }, 3000);
    }
  }
});
