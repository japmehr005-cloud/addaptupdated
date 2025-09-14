// Application State
let currentLanguage = 'en';
let currentPage = 'landing';
let campaigns = [];
let currentCampaignData = null;

// Translation Data
const translations = {
    "en": {
        "hero_title": "Making Facebook Ads Simple for Small Business",
        "hero_description": "Just tell us about your business in plain English, and we'll create professional Facebook ad campaigns for you. No marketing degree required!",
        "try_button": "Try Addapt Free",
        "ai_powered": "AI-Powered",
        "budget_friendly": "Budget Friendly",
        "real_results": "Real Results",
        "setup_title": "Tell us about your business",
        "setup_subtitle": "Describe what you want to advertise in plain English",
        "dashboard_title": "Your Campaigns",
        "total_campaigns": "Active Campaigns",
        "total_clicks": "Total Clicks",
        "total_impressions": "Impressions",
        "total_cost": "Total Spent",
        "chatbot_title": "Campaign Assistant",
        "chatbot_welcome": "Hi! Ask me about your campaign performance.",
        "chatbot_placeholder": "Ask about your metrics...",
        "bot_welcome": "Hi! Tell me about your business. For example: \"I run a cafe in Delhi and want to promote our new coffee varieties with a budget of ₹5000\"",
        "processing": "Processing your request...",
        "campaign_created": "Great! I've extracted the following details from your description:",
        "new_campaign": "New Campaign"
    },
    "hi": {
        "hero_title": "छोटे व्यापार के लिए फेसबुक विज्ञापन सरल बनाना",
        "hero_description": "अपने व्यापार के बारे में सरल हिंदी में बताएं, हम आपके लिए प्रोफेशनल फेसबुक विज्ञापन बनाएंगे। मार्केटिंग की डिग्री की जरूरत नहीं!",
        "try_button": "एडाप्ट मुफ्त में आज़माएं",
        "ai_powered": "AI-संचालित",
        "budget_friendly": "बजट अनुकूल",
        "real_results": "वास्तविक परिणाम",
        "setup_title": "अपने व्यापार के बारे में बताएं",
        "setup_subtitle": "सरल हिंदी में बताएं कि आप क्या विज्ञापन करना चाहते हैं",
        "dashboard_title": "आपके अभियान",
        "total_campaigns": "सक्रिय अभियान",
        "total_clicks": "कुल क्लिक्स",
        "total_impressions": "इंप्रेशन्स",
        "total_cost": "कुल खर्च",
        "chatbot_title": "अभियान सहायक",
        "chatbot_welcome": "नमस्ते! अपने अभियान के प्रदर्शन के बारे में पूछें।",
        "chatbot_placeholder": "अपनी मेट्रिक्स के बारे में पूछें...",
        "bot_welcome": "नमस्ते! अपने व्यापार के बारे में बताएं। उदाहरण: \"मैं दिल्ली में एक कैफे चलाता हूं और नई कॉफी किस्मों का प्रचार करना चाहता हूं, मेरा बजट ₹5000 है\"",
        "processing": "आपके अनुरोध को प्रोसेस कर रहे हैं...",
        "campaign_created": "बेहतरीन! मैंने आपके विवरण से निम्नलिखित जानकारी निकाली है:",
        "new_campaign": "नया अभियान"
    }
};

// Sample campaign data
const sampleCampaigns = [
    {
        "id": 1,
        "businessType": "Cafe",
        "location": "Noida",
        "budget": 50,
        "clicks": 267,
        "impressions": 8900,
        "cost": 189,
        "status": "Active"
    },
    {
        "id": 2,
        "businessType": "Restaurant",
        "location": "Delhi",
        "budget": 75,
        "clicks": 154,
        "impressions": 6700,
        "cost": 170,
        "status": "Active"
    }
];

// Chatbot responses
const chatbotResponses = {
    "en": {
        "clicks": "You have {totalClicks} total clicks across your campaigns. That's great engagement!",
        "cost": "Your total spend is ₹{totalCost}. Average CPC is ₹{avgCpc}.",
        "impressions": "Your ads have been shown {totalImpressions} times to potential customers.",
        "performance": "Your CTR is {ctr}% which is above average. Your campaigns are performing well!",
        "default": "I can help you with information about clicks, impressions, costs, and performance. Just ask!"
    },
    "hi": {
        "clicks": "आपके अभियानों में कुल {totalClicks} क्लिक्स हैं। यह बेहतरीन एंगेजमेंट है!",
        "cost": "आपका कुल खर्च ₹{totalCost} है। औसत CPC ₹{avgCpc} है।",
        "impressions": "आपके विज्ञापनों को {totalImpressions} बार संभावित ग्राहकों को दिखाया गया है।",
        "performance": "आपका CTR {ctr}% है जो औसत से अच्छा है। आपके अभियान अच्छा प्रदर्शन कर रहे हैं!",
        "default": "मैं आपकी क्लिक्स, इंप्रेशन्स, खर्च और प्रदर्शन के बारे में जानकारी दे सकता हूं। बस पूछें!"
    }
};

// Initialize application when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing app...');
    
    // Initialize with sample data
    campaigns = [...sampleCampaigns];
    
    // Small delay to ensure all DOM elements are ready
    setTimeout(() => {
        setupEventListeners();
        updateLanguage();
        showPage('landing');
    }, 100);
});

// Event Listeners Setup
function setupEventListeners() {
    console.log('Setting up event listeners...');
    
    // Try Addapt Free button - main CTA
    const tryBtn = document.getElementById('try-addapt-btn');
    if (tryBtn) {
        console.log('Found try button, adding listener');
        tryBtn.onclick = function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('Try button clicked');
            showPage('setup');
            return false;
        };
    } else {
        console.error('Try button not found');
    }
    
    // Language toggle buttons
    const langEnBtns = document.querySelectorAll('[id^="lang-en"]');
    const langHiBtns = document.querySelectorAll('[id^="lang-hi"]');
    
    langEnBtns.forEach(btn => {
        btn.onclick = function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('English selected');
            switchLanguage('en');
            return false;
        };
    });
    
    langHiBtns.forEach(btn => {
        btn.onclick = function(e) {
            e.preventDefault();
            e.stopPropagation();
            console.log('Hindi selected');
            switchLanguage('hi');
            return false;
        };
    });
    
    // Back to home button
    const backBtn = document.getElementById('back-to-home');
    if (backBtn) {
        backBtn.onclick = function(e) {
            e.preventDefault();
            e.stopPropagation();
            showPage('landing');
            return false;
        };
    }
    
    // New campaign button
    const newCampaignBtn = document.getElementById('new-campaign');
    if (newCampaignBtn) {
        newCampaignBtn.onclick = function(e) {
            e.preventDefault();
            e.stopPropagation();
            showPage('setup');
            return false;
        };
    }
    
    // Send message button
    const sendBtn = document.getElementById('send-message');
    if (sendBtn) {
        sendBtn.onclick = function(e) {
            e.preventDefault();
            e.stopPropagation();
            sendMessage();
            return false;
        };
    }
    
    // User input enter key
    const userInput = document.getElementById('user-input');
    if (userInput) {
        userInput.onkeypress = function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
                return false;
            }
        };
    }
    
    // Create campaign button
    const createBtn = document.getElementById('create-campaign');
    if (createBtn) {
        createBtn.onclick = function(e) {
            e.preventDefault();
            e.stopPropagation();
            createCampaign();
            return false;
        };
    }
    
    // Edit campaign button
    const editBtn = document.getElementById('edit-campaign');
    if (editBtn) {
        editBtn.onclick = function(e) {
            e.preventDefault();
            e.stopPropagation();
            editCampaign();
            return false;
        };
    }
    
    // Chatbot toggle
    const chatbotToggle = document.getElementById('chatbot-toggle');
    if (chatbotToggle) {
        chatbotToggle.onclick = function(e) {
            e.preventDefault();
            e.stopPropagation();
            toggleChatbot();
            return false;
        };
    }
    
    // Chatbot send
    const chatbotSend = document.getElementById('chatbot-send');
    if (chatbotSend) {
        chatbotSend.onclick = function(e) {
            e.preventDefault();
            e.stopPropagation();
            sendChatbotMessage();
            return false;
        };
    }
    
    // Chatbot input
    const chatbotInput = document.getElementById('chatbot-input');
    if (chatbotInput) {
        chatbotInput.onkeypress = function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                sendChatbotMessage();
                return false;
            }
        };
    }
    
    console.log('Event listeners setup complete');
}

// Language Management
function switchLanguage(lang) {
    console.log('Switching to language:', lang);
    currentLanguage = lang;
    updateLanguage();
    updateLanguageButtons();
}

function updateLanguage() {
    const elements = [
        'hero-title', 'hero-description', 'try-button', 'feature-ai', 
        'feature-budget', 'feature-results', 'setup-title', 'setup-subtitle',
        'dashboard-title', 'metric-campaigns', 'metric-clicks', 
        'metric-impressions', 'metric-cost', 'chatbot-title', 
        'chatbot-welcome', 'bot-welcome', 'new-campaign'
    ];
    
    elements.forEach(id => {
        const element = document.getElementById(id);
        const key = id.replace(/-/g, '_');
        if (element && translations[currentLanguage][key]) {
            element.textContent = translations[currentLanguage][key];
        }
    });
    
    // Update placeholders
    const chatbotInput = document.getElementById('chatbot-input');
    if (chatbotInput) {
        chatbotInput.placeholder = translations[currentLanguage]['chatbot_placeholder'];
    }
    
    const userInput = document.getElementById('user-input');
    if (userInput) {
        const placeholder = currentLanguage === 'hi' 
            ? 'यहाँ अपने व्यापार का विवरण लिखें...' 
            : 'Type your business description here...';
        userInput.placeholder = placeholder;
    }
}

function updateLanguageButtons() {
    document.querySelectorAll('.language-btn').forEach(btn => {
        btn.classList.remove('active');
        if ((btn.id.includes('en') && currentLanguage === 'en') || 
            (btn.id.includes('hi') && currentLanguage === 'hi')) {
            btn.classList.add('active');
        }
    });
}

// Page Navigation
function showPage(pageId) {
    console.log('Showing page:', pageId);
    
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.add('hidden');
    });
    
    // Show target page
    const targetPage = document.getElementById(pageId + '-page');
    if (targetPage) {
        targetPage.classList.remove('hidden');
        currentPage = pageId;
        console.log('Page switched to:', pageId);
    } else {
        console.error('Page not found:', pageId + '-page');
    }
    
    // Page-specific actions
    if (pageId === 'dashboard') {
        setTimeout(() => {
            updateDashboard();
            initializeChart();
        }, 100);
    }
    
    if (pageId === 'setup') {
        setTimeout(resetChatInterface, 100);
    }
}

// Chat Interface Functions
function sendMessage() {
    console.log('Send message called');
    const input = document.getElementById('user-input');
    if (!input) {
        console.error('User input not found');
        return;
    }
    
    const message = input.value.trim();
    console.log('Message to send:', message);
    
    if (!message) {
        alert(currentLanguage === 'hi' ? 'कृपया अपने व्यापार का विवरण दें' : 'Please enter your business description');
        return;
    }
    
    // Add user message to chat
    addMessageToChat(message, 'user');
    
    // Clear input
    input.value = '';
    
    // Show processing message
    addMessageToChat(translations[currentLanguage]['processing'], 'bot');
    
    // Process the message with NLP
    setTimeout(() => {
        processUserMessage(message);
    }, 1500);
}

function addMessageToChat(message, sender) {
    const chatMessages = document.getElementById('chat-messages');
    if (!chatMessages) {
        console.error('Chat messages container not found');
        return;
    }
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;
    
    const messageText = document.createElement('span');
    messageText.className = 'message-text';
    messageText.textContent = message;
    
    messageDiv.appendChild(messageText);
    chatMessages.appendChild(messageDiv);
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function processUserMessage(message) {
    console.log('Processing message:', message);
    
    // Remove the processing message
    const chatMessages = document.getElementById('chat-messages');
    if (chatMessages) {
        const lastMessage = chatMessages.lastElementChild;
        if (lastMessage && lastMessage.classList.contains('bot-message')) {
            chatMessages.removeChild(lastMessage);
        }
    }
    
    // Simple NLP processing
    const extractedData = extractCampaignData(message);
    currentCampaignData = extractedData;
    
    console.log('Extracted data:', extractedData);
    
    // Show success message
    addMessageToChat(translations[currentLanguage]['campaign_created'], 'bot');
    
    // Show campaign review form
    showCampaignReview(extractedData);
}

function extractCampaignData(message) {
    const lowerMessage = message.toLowerCase();
    
    // Business type detection
    let businessType = 'Business';
    const businessTypes = {
        'cafe': ['cafe', 'coffee', 'कैफे', 'कॉफी'],
        'restaurant': ['restaurant', 'food', 'रेस्टोरेंट', 'भोजन'],
        'shop': ['shop', 'store', 'दुकान', 'स्टोर'],
        'gym': ['gym', 'fitness', 'जिम', 'फिटनेस'],
        'salon': ['salon', 'beauty', 'सैलून', 'ब्यूटी']
    };
    
    for (const [type, keywords] of Object.entries(businessTypes)) {
        if (keywords.some(keyword => lowerMessage.includes(keyword))) {
            businessType = type.charAt(0).toUpperCase() + type.slice(1);
            break;
        }
    }
    
    // Location detection
    let location = 'Delhi';
    const locations = ['delhi', 'mumbai', 'bangalore', 'chennai', 'kolkata', 'pune', 'hyderabad', 'noida', 'gurgaon'];
    for (const loc of locations) {
        if (lowerMessage.includes(loc)) {
            location = loc.charAt(0).toUpperCase() + loc.slice(1);
            break;
        }
    }
    
    // Budget extraction
    let budget = 3000;
    const budgetMatch = message.match(/₹?(\d+)/);
    if (budgetMatch) {
        budget = Math.min(parseInt(budgetMatch[1]), 10000);
    }
    
    // Duration (default to 30 days)
    let duration = 30;
    const durationMatch = message.match(/(\d+)\s*(day|days|दिन)/);
    if (durationMatch) {
        duration = parseInt(durationMatch[1]);
    }
    
    return {
        businessType,
        location,
        budget,
        duration
    };
}

function showCampaignReview(data) {
    const reviewBusiness = document.getElementById('review-business');
    const reviewLocation = document.getElementById('review-location');
    const reviewBudget = document.getElementById('review-budget');
    const reviewDuration = document.getElementById('review-duration');
    const campaignReview = document.getElementById('campaign-review');
    
    if (reviewBusiness) reviewBusiness.value = data.businessType;
    if (reviewLocation) reviewLocation.value = data.location;
    if (reviewBudget) reviewBudget.value = `₹${data.budget}`;
    if (reviewDuration) reviewDuration.value = `${data.duration} days`;
    
    if (campaignReview) {
        campaignReview.classList.remove('hidden');
    }
}

function createCampaign() {
    console.log('Creating campaign:', currentCampaignData);
    
    if (!currentCampaignData) return;
    
    // Create new campaign
    const newCampaign = {
        id: campaigns.length + 1,
        businessType: currentCampaignData.businessType,
        location: currentCampaignData.location,
        budget: currentCampaignData.budget,
        clicks: Math.floor(Math.random() * 100) + 50,
        impressions: Math.floor(Math.random() * 5000) + 2000,
        cost: Math.floor(Math.random() * currentCampaignData.budget * 0.8) + 20,
        status: 'Active'
    };
    
    campaigns.push(newCampaign);
    console.log('Campaign created, navigating to dashboard');
    
    // Navigate to dashboard
    showPage('dashboard');
}

function editCampaign() {
    const campaignReview = document.getElementById('campaign-review');
    if (campaignReview) {
        campaignReview.classList.add('hidden');
    }
}

function resetChatInterface() {
    const chatMessages = document.getElementById('chat-messages');
    const userInput = document.getElementById('user-input');
    const campaignReview = document.getElementById('campaign-review');
    
    if (chatMessages) {
        chatMessages.innerHTML = `
            <div class="message bot-message">
                <span id="bot-welcome" class="message-text">${translations[currentLanguage]['bot_welcome']}</span>
            </div>
        `;
    }
    
    if (userInput) {
        userInput.value = '';
    }
    
    if (campaignReview) {
        campaignReview.classList.add('hidden');
    }
}

// Dashboard Functions
function updateDashboard() {
    console.log('Updating dashboard with campaigns:', campaigns);
    
    const totalCampaigns = campaigns.length;
    const totalClicks = campaigns.reduce((sum, c) => sum + c.clicks, 0);
    const totalImpressions = campaigns.reduce((sum, c) => sum + c.impressions, 0);
    const totalCost = campaigns.reduce((sum, c) => sum + c.cost, 0);
    
    // Update metric cards
    const totalCampaignsEl = document.getElementById('total-campaigns');
    const totalClicksEl = document.getElementById('total-clicks');
    const totalImpressionsEl = document.getElementById('total-impressions');
    const totalCostEl = document.getElementById('total-cost');
    
    if (totalCampaignsEl) totalCampaignsEl.textContent = totalCampaigns;
    if (totalClicksEl) totalClicksEl.textContent = totalClicks.toLocaleString();
    if (totalImpressionsEl) totalImpressionsEl.textContent = totalImpressions.toLocaleString();
    if (totalCostEl) totalCostEl.textContent = `₹${totalCost}`;
    
    // Update campaign list
    updateCampaignList();
}

function updateCampaignList() {
    const container = document.getElementById('campaigns-container');
    if (!container) return;
    
    container.innerHTML = '';
    
    campaigns.forEach(campaign => {
        const campaignCard = document.createElement('div');
        campaignCard.className = 'campaign-card';
        
        campaignCard.innerHTML = `
            <div class="campaign-header">
                <h3 class="campaign-name">${campaign.businessType} - ${campaign.location}</h3>
                <span class="campaign-status">${campaign.status}</span>
            </div>
            <div class="campaign-metrics">
                <div class="campaign-metric">
                    <div class="campaign-metric-label">Clicks</div>
                    <div class="campaign-metric-value">${campaign.clicks}</div>
                </div>
                <div class="campaign-metric">
                    <div class="campaign-metric-label">Impressions</div>
                    <div class="campaign-metric-value">${campaign.impressions.toLocaleString()}</div>
                </div>
                <div class="campaign-metric">
                    <div class="campaign-metric-label">Budget</div>
                    <div class="campaign-metric-value">₹${campaign.budget}</div>
                </div>
                <div class="campaign-metric">
                    <div class="campaign-metric-label">Spent</div>
                    <div class="campaign-metric-value">₹${campaign.cost}</div>
                </div>
            </div>
        `;
        
        container.appendChild(campaignCard);
    });
}

// Chart initialization
function initializeChart() {
    const ctx = document.getElementById('performance-chart');
    if (!ctx) {
        console.error('Chart canvas not found');
        return;
    }
    
    console.log('Initializing chart');
    
    // Destroy existing chart if it exists
    if (window.performanceChart) {
        window.performanceChart.destroy();
    }
    
    const chartData = {
        labels: campaigns.map(c => `${c.businessType} - ${c.location}`),
        datasets: [
            {
                label: 'Clicks',
                data: campaigns.map(c => c.clicks),
                backgroundColor: '#1FB8CD',
                borderColor: '#1FB8CD',
                borderWidth: 1
            },
            {
                label: 'Cost (₹)',
                data: campaigns.map(c => c.cost),
                backgroundColor: '#FFC185',
                borderColor: '#FFC185',
                borderWidth: 1
            }
        ]
    };
    
    window.performanceChart = new Chart(ctx, {
        type: 'bar',
        data: chartData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                }
            },
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });
}

// Chatbot Functions
function toggleChatbot() {
    const body = document.getElementById('chatbot-body');
    const toggle = document.getElementById('chatbot-toggle');
    
    if (!body || !toggle) return;
    
    if (body.classList.contains('collapsed')) {
        body.classList.remove('collapsed');
        toggle.textContent = '−';
    } else {
        body.classList.add('collapsed');
        toggle.textContent = '+';
    }
}

function sendChatbotMessage() {
    const input = document.getElementById('chatbot-input');
    if (!input) return;
    
    const message = input.value.trim();
    
    if (!message) return;
    
    // Add user message
    addChatbotMessage(message, 'user');
    
    // Clear input
    input.value = '';
    
    // Generate bot response
    setTimeout(() => {
        const response = generateChatbotResponse(message);
        addChatbotMessage(response, 'bot');
    }, 500);
}

function addChatbotMessage(message, sender) {
    const container = document.getElementById('chatbot-messages');
    if (!container) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `chatbot-message ${sender}`;
    messageDiv.textContent = message;
    
    container.appendChild(messageDiv);
    container.scrollTop = container.scrollHeight;
}

function generateChatbotResponse(message) {
    const lowerMessage = message.toLowerCase();
    const responses = chatbotResponses[currentLanguage];
    
    // Calculate metrics
    const totalClicks = campaigns.reduce((sum, c) => sum + c.clicks, 0);
    const totalImpressions = campaigns.reduce((sum, c) => sum + c.impressions, 0);
    const totalCost = campaigns.reduce((sum, c) => sum + c.cost, 0);
    const avgCpc = totalClicks > 0 ? (totalCost / totalClicks).toFixed(2) : 0;
    const ctr = totalImpressions > 0 ? ((totalClicks / totalImpressions) * 100).toFixed(2) : 0;
    
    // Keyword detection
    if (lowerMessage.includes('click') || lowerMessage.includes('क्लिक')) {
        return responses.clicks.replace('{totalClicks}', totalClicks);
    }
    
    if (lowerMessage.includes('cost') || lowerMessage.includes('spend') || lowerMessage.includes('खर्च') || lowerMessage.includes('लागत')) {
        return responses.cost.replace('{totalCost}', totalCost).replace('{avgCpc}', avgCpc);
    }
    
    if (lowerMessage.includes('impression') || lowerMessage.includes('इंप्रेशन')) {
        return responses.impressions.replace('{totalImpressions}', totalImpressions.toLocaleString());
    }
    
    if (lowerMessage.includes('performance') || lowerMessage.includes('प्रदर्शन') || lowerMessage.includes('ctr')) {
        return responses.performance.replace('{ctr}', ctr);
    }
    
    return responses.default;
}