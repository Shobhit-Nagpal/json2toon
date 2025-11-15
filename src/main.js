import './style.css'
import { jsonToToon, countTokens } from './convert.js'

document.querySelector('#app').innerHTML = `
  <div class="container">
    <div class="header">
      <h1>🦉 JSON to TOON</h1>
      <p>Compress your JSON</p>
    </div>

    <div class="converter-grid">
      <div class="panel">
        <div class="panel-header">
          <span>JSON</span>
          <span class="token-count" id="jsonTokens">0 tokens</span>
        </div>
        <textarea id="jsonInput" placeholder="Paste JSON here..."></textarea>
      </div>

      <div class="panel">
        <div class="panel-header">
          <span>TOON</span>
          <span class="token-count" id="toonTokens">0 tokens</span>
        </div>
        <textarea id="toonOutput" readonly></textarea>
      </div>
    </div>

    <div class="button-group">
      <button id="convertBtn">Convert</button>
      <button id="copyBtn">Copy</button>
      <button id="clearBtn">Clear</button>
    </div>

    <div id="message" class="message"></div>
  </div>
`

// Event handlers
const jsonInput = document.getElementById('jsonInput')
const toonOutput = document.getElementById('toonOutput')
const convertBtn = document.getElementById('convertBtn')
const copyBtn = document.getElementById('copyBtn')
const clearBtn = document.getElementById('clearBtn')
const message = document.getElementById('message')

function updateTokenCounts() {
  document.getElementById('jsonTokens').textContent = 
    `${countTokens(jsonInput.value)} tokens`
  document.getElementById('toonTokens').textContent = 
    `${countTokens(toonOutput.value)} tokens`
}

function showMessage(text, type = 'success') {
  message.textContent = text
  message.className = `message ${type}`
  setTimeout(() => message.className = 'message', 3000)
}

convertBtn.addEventListener('click', () => {
  try {
    const parsed = JSON.parse(jsonInput.value)
    const toonLines = jsonToToon(parsed)
    toonOutput.value = toonLines.join('\n')
    updateTokenCounts()
    showMessage('Converted!', 'success')
  } catch (e) {
    showMessage(`Invalid JSON: ${e.message}`, 'error')
  }
})

copyBtn.addEventListener('click', async () => {
  if (!toonOutput.value) {
    showMessage('Nothing to copy', 'error')
    return
  }
  await navigator.clipboard.writeText(toonOutput.value)
  showMessage('Copied!', 'success')
})

clearBtn.addEventListener('click', () => {
  jsonInput.value = ''
  toonOutput.value = ''
  updateTokenCounts()
})

jsonInput.addEventListener('input', updateTokenCounts)
