
        /*
        ========================================
        📚 PDF URL CONFIGURATION GUIDE
        ========================================
        
        HOW TO ADD YOUR PDF URLs:
        
        1. Replace the example URLs below with your actual WordPress PDF URLs
        2. Use this KEY FORMAT: '{topic}_SDG{goal}_{audience}_{country}'
        
        KEY COMPONENTS EXPLAINED:
        - {topic}: ITEG, MBGC, PBRC, SIDR, SDGC, GSMF, GFSS, PCRR
        - {goal}: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17
        - {audience}: children, teens, adults, managers, educators, policymakers
        - {country}: china, india, usa, indonesia, pakistan, nigeria, brazil, bangladesh, russia, mexico
        
        EXAMPLE KEY BREAKDOWN:
        'MBGC_SDG7_adults_italy' means:
        - Topic: MBGC (Biogas Solutions)
        - SDG Goal: 7 (Affordable Clean Energy)
        - Audience: adults (Adults - General Public)
        - Country: italy (Italy)
        
        REAL EXAMPLES TO COPY:
        'ITEG_SDG13_teens_china' = Rotor Technology + Climate Action + Teenagers + China
        'PBRC_SDG14_children_usa' = Micro Algae + Life Below Water + Children + USA
        'SIDR_SDG2_managers_brazil' = Agro Innovation + Zero Hunger + Managers + Brazil
        */

        const pdfUrls = {
            //  REPLACE THESE EXAMPLE URLs WITH YOUR ACTUAL WORDPRESS PDF URLs:

            // Example entries (DELETE THESE and add your real URLs):
            'SIDR_SDG11_children_indonesia_A': 'https://jwt-jwt.eu/gg/wp-content/uploads/2025/07/SIDR-CHILDREN-INDONESIA-1-3.pdf',
            'SIDR_SDG11_children_indonesia_Ba ': 'https://jwt-jwt.eu/gg/wp-content/uploads/2025/07/SIDR-BA-Children-indonesia-.pdf',
            'SIDR_SDG11_children_indonesia_Bb': 'https://jwt-jwt.eu/gg/wp-content/uploads/2025/07/SDG-11-Bb-fiction.pdf',
            'SIDR_SDG11_children_indonesia_C': 'https://jwt-jwt.eu/gg/wp-content/uploads/2025/07/combined-ABa-Bb.pdf',
            //  ADD YOUR ACTUAL PDF URLs HERE following the pattern above:
            // 'PBRC_SDG14_children_usa': 'https://your-wordpress-site.com/wp-content/uploads/pdfs/algae-usa-children.pdf',
            // 'SIDR_SDG2_managers_brazil': 'https://your-wordpress-site.com/wp-content/uploads/pdfs/agro-brazil-managers.pdf',
            // 'SDGC_SDG6_educators_india': 'https://your-wordpress-site.com/wp-content/uploads/pdfs/water-india-educators.pdf',
            // 'GSMF_SDG9_policymakers_usa': 'https://your-wordpress-site.com/wp-content/uploads/pdfs/separation-usa-policy.pdf',
            // 'GFSS_SDG12_adults_nigeria': 'https://your-wordpress-site.com/wp-content/uploads/pdfs/emg-nigeria-adults.pdf',
            // 'PCRR_SDG1_children_bangladesh': 'https://your-wordpress-site.com/wp-content/uploads/pdfs/recovery-bangladesh-children.pdf',

            // Continue adding more combinations as needed...
            // Remember: You can have multiple PDFs for the same topic with different audiences/countries
        };

        // Dropdown functionality
        function toggleDropdown(id) {
            const dropdown = document.getElementById(id);
            const arrow = document.getElementById(id + '-arrow');

            if (dropdown && arrow) {
                if (dropdown.classList.contains('active')) {
                    dropdown.classList.remove('active');
                    arrow.textContent = '▼';
                } else {
                    dropdown.classList.add('active');
                    arrow.textContent = '▲';
                }
            }
        }

        // eBook generator functionality
        function generateEbook() {
            const topic = document.getElementById('pppp-topic').value;
            const sdgGoal = document.getElementById('sdg-goal').value;
            const audience = document.getElementById('audience').value;
            const country = document.getElementById('country').value;
            const format = document.getElementById('format').value;
            document.getElementById('summary-section').style.display = 'block';
            document.getElementById('summary-content').innerHTML = '';

            if (!topic || !sdgGoal || !audience || !country || !format) {
                alert('Please fill in all fields to generate your eBook!');
                return;
            }

            // Generate key based on selections
            const pdfKey = topic + '_SDG' + sdgGoal + '_' + audience + '_' + country + '_' + format;
            const pdfUrl = pdfUrls[pdfKey];

            // Show loading state
            const button = document.querySelector('.generate-btn');
            const originalText = button.textContent;
            button.textContent = '⏳ Generating...';
            button.disabled = true;

            // Simulate PDF generation process
            setTimeout(function () {
                const resultDiv = document.getElementById('generated-result');
                const resultContent = resultDiv.querySelector('.result-content');

                if (pdfUrl) {
                    // PDF is available
                    resultContent.innerHTML = '<h3 class="result-success">✅ eBook Generated Successfully!</h3>' +
                        '<p style="margin-bottom: 15px;">Your personalized sustainability eBook is ready for download.</p>' +
                        '<a href="' + pdfUrl + '" target="_blank" class="generate-btn" style="display: inline-block; text-decoration: none; padding: 10px 25px; font-size: 16px;">' +
                        '📥 Download eBook</a>';
                } else {
                    // PDF not available - show coming soon
                    resultContent.innerHTML = '<h3 class="result-pending">⏳ Coming Soon!</h3>' +
                        '<p style="margin-bottom: 15px;">This eBook combination is being prepared. Please check back later or try a different selection.</p>' +
                        '<p style="font-size: 14px; color: #666;">Requested: ' + pdfKey + '</p>';
                }

                resultDiv.style.display = 'block';
                resultDiv.scrollIntoView({ behavior: 'smooth' });

                button.textContent = originalText;
                button.disabled = false;

                // Log for debugging
                console.log('Generated PDF key:', pdfKey);
                console.log('PDF URL:', pdfUrl || 'Not available');
            }, 2000);
        }

        // Feedback form functionality
        function submitFeedback(event) {
            event.preventDefault();
            const form = event.target;
            const email = form.querySelector('input[type="email"]').value;
            const feedback = form.querySelector('textarea').value;

            alert('Thank you for your feedback! We will get back to you soon at ' + email);
            form.reset();
        }

        // Initialize on page load
        document.addEventListener('DOMContentLoaded', function () {
            // Set initial state for dropdowns
            const dropdowns = ['pppp-sections', 'resources', 'partnerships'];
            dropdowns.forEach(function (id) {
                const dropdown = document.getElementById(id);
                const arrow = document.getElementById(id + '-arrow');
                if (dropdown && arrow) {
                    dropdown.classList.remove('active');
                    arrow.textContent = '▼';
                }
            });

            // Add animations to stat cards
            setTimeout(function () {
                const cards = document.querySelectorAll('.stat-card');
                cards.forEach(function (card, index) {
                    card.style.animationDelay = (index * 0.2) + 's';
                    card.style.animation = 'fadeInUp 0.6s ease forwards';
                });
            }, 500);

            // Smooth scrolling for internal links
            document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
                anchor.addEventListener('click', function (e) {
                    e.preventDefault();
                    const target = document.querySelector(this.getAttribute('href'));
                    if (target) {
                        target.scrollIntoView({
                            behavior: 'smooth'
                        });
                    }
                });
            });
        });

        // Helper: Get current form selections
        function getCurrentSelections() {
            return {
                topic: document.getElementById('pppp-topic').value,
                sdgGoal: document.getElementById('sdg-goal').value,
                audience: document.getElementById('audience').value,
                country: document.getElementById('country').value,
                format: document.getElementById('format').value
            };
        }

        document.getElementById('generate-summary-btn').onclick = async function () {
            const selections = getCurrentSelections();
            if (!selections.topic || !selections.sdgGoal) {
                alert('Please select a topic and SDG goal first.');
                return;
            }
            const summaryContent = document.getElementById('summary-content');
            summaryContent.innerHTML = '⏳ Generating summary...';

            // --- Streaming summary logic ---
            const OPENROUTER_API_KEY = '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';
            let summaryText = '';
            try {
                const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': 'Bearer ' + OPENROUTER_API_KEY
                    },
                    body: JSON.stringify({
                        model: 'deepseek/deepseek-chat-v3-0324:free',
                        stream: true,
                        messages: [
                            {
                                role: 'user',
                                content: `Write a detailed, structured article (not just a summary) about the topic "${selections.topic}" for SDG Goal ${selections.sdgGoal}, audience: ${selections.audience}, country: ${selections.country}, format: ${selections.format}. Include sections, examples, and actionable insights in point/list form.`
                            }
                        ]
                    })
                });

                if (!response.body) {
                    summaryContent.innerText = '❌ Streaming not supported in this browser.';
                    return;
                }

                const reader = response.body.getReader();
                const decoder = new TextDecoder('utf-8');
                let buffer = '';
                summaryContent.innerHTML = '';

                while (true) {
                    const { value, done } = await reader.read();
                    if (done) break;
                    buffer += decoder.decode(value, { stream: true });
                    let lines = buffer.split('\n');
                    buffer = lines.pop();

                    for (let line of lines) {
                        line = line.trim();
                        if (line.startsWith('data:')) {
                            const dataStr = line.replace(/^data:\s*/, '');
                            if (dataStr === '[DONE]') continue;
                            try {
                                const data = JSON.parse(dataStr);
                                const delta = data.choices?.[0]?.delta?.content || '';
                                if (delta) {
                                    summaryText += delta;
                                    summaryContent.innerHTML = summaryText.replace(/\n/g, '<br>');
                                }
                            } catch (e) { }
                        }
                    }
                }
            } catch (err) {
                summaryContent.innerText = '❌ Error generating summary.';
                console.error('Error in summary:', err);
                return;
            }

            // --- Chatbot logic for follow-up questions ---
            let chatMessages = []; // Maintains chat context

            function showChatArea() {
                document.getElementById('chat-area').style.display = 'block';
            }

            function renderChatHistory() {
                const chatHistory = document.getElementById('chat-history');
                chatHistory.innerHTML = '';
                chatMessages.forEach(msg => {
                    if (msg.role === 'user') {
                        chatHistory.innerHTML += `<div style="margin:6px 0;"><b>You:</b> ${msg.content}</div>`;
                    } else if (msg.role === 'assistant') {
                        chatHistory.innerHTML += `<div style="margin:6px 0; color:#0077be;"><b>AI:</b> ${msg.content.replace(/\n/g, '<br>')}</div>`;
                    }
                });
            }

            document.getElementById('send-chat-btn').onclick = async function () {
                const input = document.getElementById('chat-input');
                const question = input.value.trim();
                if (!question) return;
                input.value = '';
                chatMessages.push({ role: 'user', content: question });
                renderChatHistory();

                // Show typing indicator
                const chatHistory = document.getElementById('chat-history');
                chatHistory.innerHTML += `<div id="ai-typing" style="color:#888;">AI is typing...</div>`;
                chatHistory.scrollTop = chatHistory.scrollHeight;

                try {
                    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': 'Bearer ' + OPENROUTER_API_KEY
                        },
                        body: JSON.stringify({
                            model: 'deepseek/deepseek-chat-v3-0324:free',
                            stream: true,
                            messages: chatMessages
                        })
                    });

                    if (!response.body) {
                        document.getElementById('ai-typing').innerText = '❌ Streaming not supported in this browser.';
                        return;
                    }

                    const reader = response.body.getReader();
                    const decoder = new TextDecoder('utf-8');
                    let buffer = '';
                    let aiText = '';

                    // Replace typing indicator with streaming answer
                    document.getElementById('ai-typing').innerHTML = '<b>AI:</b> ';

                    while (true) {
                        const { value, done } = await reader.read();
                        if (done) break;
                        buffer += decoder.decode(value, { stream: true });
                        let lines = buffer.split('\n');
                        buffer = lines.pop();

                        for (let line of lines) {
                            line = line.trim();
                            if (line.startsWith('data:')) {
                                const dataStr = line.replace(/^data:\s*/, '');
                                if (dataStr === '[DONE]') continue;
                                try {
                                    const data = JSON.parse(dataStr);
                                    const delta = data.choices?.[0]?.delta?.content || '';
                                    if (delta) {
                                        aiText += delta;
                                        document.getElementById('ai-typing').innerHTML = `<b>AI:</b> ${aiText.replace(/\n/g, '<br>')}`;
                                        chatHistory.scrollTop = chatHistory.scrollHeight;
                                    }
                                } catch (e) { }
                            }
                        }
                    }

                    // Remove typing indicator and add final AI message to chat
                    document.getElementById('ai-typing').remove();
                    chatMessages.push({ role: 'assistant', content: aiText });
                    renderChatHistory();
                    chatHistory.scrollTop = chatHistory.scrollHeight;
                } catch (err) {
                    document.getElementById('ai-typing').innerText = '❌ Error generating answer.';
                    console.error('Error in chat:', err);
                }
            };

            // After summary is generated, show chat and add summary as first AI message in chat
            if (summaryText && !chatMessages.length) {
                // Remove HTML tags for chat context, keep line breaks
                const summaryForChat = summaryText.replace(/<[^>]+>/g, '').replace(/<br\s*\/?>/gi, '\n');
                chatMessages.push({ role: 'assistant', content: summaryForChat });
                renderChatHistory();
            }
            showChatArea();
        };

        // --- Chatbot logic for follow-up questions ---
        let chatMessages = []; // Maintains chat context

        function showChatArea() {
            document.getElementById('chat-area').style.display = 'block';
        }

        function renderChatHistory() {
            const chatHistory = document.getElementById('chat-history');
            chatHistory.innerHTML = '';
            chatMessages.forEach(msg => {
                if (msg.role === 'user') {
                    chatHistory.innerHTML += `<div style="margin:6px 0;"><b>You:</b> ${msg.content}</div>`;
                } else if (msg.role === 'assistant') {
                    chatHistory.innerHTML += `<div style="margin:6px 0; color:#0077be;"><b>AI:</b> ${msg.content.replace(/\n/g, '<br>')}</div>`;
                }
            });
        }

        document.getElementById('send-chat-btn').onclick = async function () {
            const input = document.getElementById('chat-input');
            const question = input.value.trim();
            if (!question) return;
            input.value = '';
            chatMessages.push({ role: 'user', content: question });
            renderChatHistory();

            // Show typing indicator
            const chatHistory = document.getElementById('chat-history');
            chatHistory.innerHTML += `<div id="ai-typing" style="color:#888;">AI is typing...</div>`;
            chatHistory.scrollTop = chatHistory.scrollHeight;

            const OPENROUTER_API_KEY = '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';

            try {
                const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': 'Bearer ' + OPENROUTER_API_KEY
                    },
                    body: JSON.stringify({
                        model: 'deepseek/deepseek-chat-v3-0324:free',
                        stream: true,
                        messages: chatMessages
                    })
                });

                if (!response.body) {
                    document.getElementById('ai-typing').innerText = '❌ Streaming not supported in this browser.';
                    return;
                }

                const reader = response.body.getReader();
                const decoder = new TextDecoder('utf-8');
                let buffer = '';
                let aiText = '';

                // Replace typing indicator with streaming answer
                document.getElementById('ai-typing').innerHTML = '<b>AI:</b> ';

                while (true) {
                    const { value, done } = await reader.read();
                    if (done) break;
                    buffer += decoder.decode(value, { stream: true });
                    let lines = buffer.split('\n');
                    buffer = lines.pop();

                    for (let line of lines) {
                        line = line.trim();
                        if (line.startsWith('data:')) {
                            const dataStr = line.replace(/^data:\s*/, '');
                            if (dataStr === '[DONE]') continue;
                            try {
                                const data = JSON.parse(dataStr);
                                const delta = data.choices?.[0]?.delta?.content || '';
                                if (delta) {
                                    aiText += delta;
                                    document.getElementById('ai-typing').innerHTML = `<b>AI:</b> ${aiText.replace(/\n/g, '<br>')}`;
                                    chatHistory.scrollTop = chatHistory.scrollHeight;
                                }
                            } catch (e) { }
                        }
                    }
                }

                // Remove typing indicator and add final AI message to chat
                document.getElementById('ai-typing').remove();
                chatMessages.push({ role: 'assistant', content: aiText });
                renderChatHistory();
                chatHistory.scrollTop = chatHistory.scrollHeight;
            } catch (err) {
                document.getElementById('ai-typing').innerText = '❌ Error generating answer.';
                console.error('Error in chat:', err);
            }
        };

        // (No duplicate chatbot logic or extra closing brace here)