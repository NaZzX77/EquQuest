// Application State
        const state = {
            currentPage: 'home',
            studentData: null,
            gradeGroup: '',
            currentQuiz: 'iq',
            currentQuestion: 0,
            answers: {},
            quizStarted: null,
            quizFinished: null,
            moodData: [],
            attentionWarnings: 0,
            questions: {
                '1-3': {
                    iq: [
                        
                       
                        {
                            question: "What is 18 - 9?",
                            options: ["7", "8", "9", "10"],
                            answer: "9"
                        },
                        {
                            question: "How many days are in a week?",
                            options: ["5", "6", "7", "8"],
                            answer: "7"
                        },
                        {
                            question: "Which is the largest number?",
                            options: ["15", "20", "10", "5"],
                            answer: "20"
                        },
                        {
                            question: "What is half of 10?",
                            options: ["2", "5", "8", "10"],
                            answer: "5"
                        },
                        {
                            question: "Which is the smallest number?",
                            options: ["3", "1", "5", "7"],
                            answer: "1"
                        }
                    ],
                    eq: [
                        
                        {
                            question: "What would you do if you see someone being bullied?",
                            options: ["Join in", "Tell a teacher", "Ignore it", "Laugh"],
                            answer: "Tell a teacher"
                        },
                        {
                            question: "How do you react when you don't get what you want?",
                            options: ["Get angry", "Cry", "Accept it calmly", "Blame others"],
                            answer: "Accept it calmly"
                        },
                        {
                            question: "What would you do if a classmate forgot their lunch?",
                            options: ["Laugh at them", "Share your lunch", "Ignore them", "Tell others"],
                            answer: "Share your lunch"
                        },
                        {
                            question: "How do you feel when someone compliments your work?",
                            options: ["Angry", "Proud", "Sad", "Don't care"],
                            answer: "Proud"
                        },
                        {
                            question: "What would you do if you see someone fall down?",
                            options: ["Laugh", "Help them up", "Ignore", "Tell others to laugh"],
                            answer: "Help them up"
                        }
                    ]
                },
                '4-6': {
                    iq: [
                       
                        {
                            question: "What is 25% of 80?",
                            options: ["10", "20", "30", "40"],
                            answer: "20"
                        },
                        {
                            question: "If today is Monday, what day will it be in 10 days?",
                            options: ["Thursday", "Friday", "Saturday", "Sunday"],
                            answer: "Thursday"
                        },
                        {
                            question: "What is the perimeter of a square with side length 5?",
                            options: ["10", "15", "20", "25"],
                            answer: "20"
                        },
                        {
                            question: "Which fraction is equivalent to 0.5?",
                            options: ["1/4", "1/2", "1/3", "2/3"],
                            answer: "1/2"
                        },
                        {
                            question: "What is 12 squared?",
                            options: ["121", "124", "144", "169"],
                            answer: "144"
                        }
                    ],
                    eq: [
                        {
                            question: "What would you do if you won a competition?",
                            options: ["Brag about it", "Share credit with team", "Ignore others", "Make fun of losers"],
                            answer: "Share credit with team"
                        },
                        {
                            question: "How do you handle disagreements with friends?",
                            options: ["Fight", "Talk it out", "Stop being friends", "Get others involved"],
                            answer: "Talk it out"
                        },
                        {
                            question: "What would you do if you saw someone drop their books?",
                            options: ["Laugh", "Help pick them up", "Step on them", "Ignore"],
                            answer: "Help pick them up"
                        },
                        {
                            question: "How do you feel when someone else succeeds?",
                            options: ["Jealous", "Happy for them", "Angry", "Don't care"],
                            answer: "Happy for them"
                        },
                        {
                            question: "What would you do if you broke something by accident?",
                            options: ["Hide it", "Blame someone else", "Admit it", "Run away"],
                            answer: "Admit it"
                        }
                    ]
                },
                '7-10': {
                    iq: [
                        
                        
                        {
                            question: "What is 3/4 expressed as a percentage?",
                            options: ["25%", "50%", "75%", "100%"],
                            answer: "75%"
                        },
                        {
                            question: "What is the next prime number after 7?",
                            options: ["8", "9", "10", "11"],
                            answer: "11"
                        },
                        {
                            question: "What is the sum of the angles in a quadrilateral?",
                            options: ["180°", "270°", "360°", "450°"],
                            answer: "360°"
                        },
                        {
                            question: "What is 2 to the power of 5?",
                            options: ["10", "16", "32", "64"],
                            answer: "32"
                        },
                        {
                            question: "What is the formula for the area of a circle?",
                            options: ["πd", "2πr", "πr²", "2πr²"],
                            answer: "πr²"
                        }
                    ],
                    eq: [
                        
                        
                        {
                            question: "How do you handle group project conflicts?",
                            options: ["Take over", "Compromise", "Quit the group", "Blame others"],
                            answer: "Compromise"
                        },
                        {
                            question: "What would you do if you saw someone cheating?",
                            options: ["Join them", "Report it", "Ignore it", "Blackmail them"],
                            answer: "Report it"
                        },
                        {
                            question: "How do you feel about public speaking?",
                            options: ["Terrified", "Nervous but try", "Confident", "Refuse to do it"],
                            answer: "Nervous but try"
                        },
                        {
                            question: "What would you do if you made a mistake in front of class?",
                            options: ["Laugh it off", "Feel embarrassed", "Blame others", "Run out"],
                            answer: "Laugh it off"
                        },
                        {
                            question: "How do you handle peer pressure?",
                            options: ["Always give in", "Stand your ground", "Feel confused", "Get angry"],
                            answer: "Stand your ground"
                        }
                    ]
                }
            },
            // Demo class state
            demoRunning: false,
            attentionLevel: 0,
            focusTime: 0,
            distractions: 0,
            demoInterval: null,
            sleepDetection: false,
            sleepDetectionInterval: null
        };
    
        // Motivational quotes
        const motivationalQuotes = [
            {
                text: "Education is the most powerful weapon which you can use to change the world.",
                author: "Nelson Mandela"
            },
            {
                text: "The more that you read, the more things you will know. The more that you learn, the more places you'll go.",
                author: "Dr. Seuss"
            },
            {
                text: "Success is not final, failure is not fatal: It is the courage to continue that counts.",
                author: "Winston Churchill"
            },
            {
                text: "The beautiful thing about learning is that no one can take it away from you.",
                author: "B.B. King"
            },
            {
                text: "Don't let what you cannot do interfere with what you can do.",
                author: "John Wooden"
            },
            {
                text: "The expert in anything was once a beginner.",
                author: "Helen Hayes"
            },
            {
                text: "You don't have to be great to start, but you have to start to be great.",
                author: "Zig Ziglar"
            },
            {
                text: "Learning is a treasure that will follow its owner everywhere.",
                author: "Chinese Proverb"
            }
        ];
    
        // Mock database for storing student data
        const mockDatabase = {
            students: [],
            users: [],
            teachers: [
                {
                    email: "teacher@eduquest.com",
                    password: "teacher123"
                }
            ]
        };
    
        // DOM Elements
        const pages = {
            home: document.getElementById('home-page'),
            signup: document.getElementById('signup-page'),
            login: document.getElementById('login-page'),
            teacher: document.getElementById('teacher-page'),
            quiz: document.getElementById('quiz-page'),
            results: document.getElementById('results-page'),
            dashboard: document.getElementById('dashboard-page'),
            demo: document.getElementById('demo-page')
        };
    
        // Mood Detection Elements
        const moodToggle = document.getElementById('mood-toggle');
        const moodContainer = document.getElementById('mood-detection-container');
        const moodDisplay = document.getElementById('mood-display');
        const videoFeed = document.getElementById('video-feed');
        const attentionAlert = document.getElementById('attention-alert');
        
        // Demo Class Elements
        const demoVideo = document.getElementById('demo-video');
        const sleepDetection = document.getElementById('sleep-detection');
        const startDemoBtn = document.getElementById('start-demo');
        const stopDemoBtn = document.getElementById('stop-demo');
        const joinClassBtn = document.getElementById('join-class');
        const attentionLevelEl = document.getElementById('attention-level');
        const focusTimeEl = document.getElementById('focus-time');
        const distractionsEl = document.getElementById('distractions');
    
        // Navigation Functions
        function showPage(page) {
            // Hide all pages
            Object.values(pages).forEach(p => p.classList.add('hidden'));
            // Show requested page
            pages[page].classList.remove('hidden');
            state.currentPage = page;
    
            // Special handling for dashboard page
            if (page === 'dashboard' && state.studentData) {
                document.getElementById('student-name').textContent = 
                    `${state.studentData.firstName} ${state.studentData.lastName}`;
            }
    
            // Start/stop mood detection based on page
            if (page === 'quiz' && state.currentQuiz === 'eq') {
                startMoodDetection();
                moodContainer.style.display = 'block';
            } else {
                stopMoodDetection();
                moodContainer.style.display = 'none';
            }
            
            // Stop demo when leaving demo page
            if (page !== 'demo' && state.demoRunning) {
                stopDemo();
            }
        }
    
        // Mood Detection Functions
        function startMoodDetection() {
            // Reset mood data for new quiz
            state.moodData = [];
            state.attentionWarnings = 0;
    
            // Check if browser supports media devices
            if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
                console.error("Camera access not supported");
                return;
            }
    
            // Start video stream
            navigator.mediaDevices.getUserMedia({ video: true })
                .then(stream => {
                    videoFeed.srcObject = stream;
                    detectMood();
                })
                .catch(err => {
                    console.error("Error accessing camera:", err);
                });
        }
    
        function stopMoodDetection() {
            if (videoFeed.srcObject) {
                videoFeed.srcObject.getTracks().forEach(track => track.stop());
                videoFeed.srcObject = null;
            }
        }
    
        function detectMood() {
            // This is a simplified version of the Python mood detection
            // In a real implementation, you would use a proper face detection library
            
            // Simulate mood detection for demo purposes
            const moods = ['Happy', 'Neutral', 'Sad', 'Angry', 'Surprised'];
            const randomMood = moods[Math.floor(Math.random() * moods.length)];
            
            // Update display
            moodDisplay.textContent = `Mood: ${randomMood}`;
            
            // Store mood data for analysis
            if (state.currentPage === 'quiz' && state.currentQuiz === 'eq') {
                state.moodData.push(randomMood);
                
                // Simulate attention check (every 5-10 seconds)
                if (Math.random() < 0.1) {
                    const isDistracted = Math.random() < 0.3; // 30% chance of being distracted
                    if (isDistracted) {
                        state.attentionWarnings++;
                        attentionAlert.style.display = 'block';
                        setTimeout(() => {
                            attentionAlert.style.display = 'none';
                        }, 3000);
                    }
                }
            }
            
            // Continue detection
            if (state.currentPage === 'quiz' && state.currentQuiz === 'eq') {
                setTimeout(detectMood, 1000);
            }
        }
    
        // Toggle mood detection visibility
        moodToggle.addEventListener('click', () => {
            moodContainer.style.display = moodContainer.style.display === 'none' ? 'block' : 'none';
        });
    
        // Demo Class Functions
        function startDemo() {
            // Check if browser supports media devices
            if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
                alert("Camera access is not supported in your browser");
                return;
            }
            
            // Request camera access
            navigator.mediaDevices.getUserMedia({ video: true })
                .then(stream => {
                    demoVideo.srcObject = stream;
                    state.demoRunning = true;
                    startDemoBtn.disabled = true;
                    stopDemoBtn.disabled = false;
                    
                    // Start updating stats
                    state.demoInterval = setInterval(updateDemoStats, 1000);
                    
                    // Start sleep detection simulation
                    startSleepDetection();
                })
                .catch(err => {
                    console.error("Error accessing camera:", err);
                    alert("Could not access camera. Please make sure you've granted permission.");
                });
        }
        
        function stopDemo() {
            if (demoVideo.srcObject) {
                demoVideo.srcObject.getTracks().forEach(track => track.stop());
                demoVideo.srcObject = null;
            }
            
            state.demoRunning = false;
            startDemoBtn.disabled = false;
            stopDemoBtn.disabled = true;
            
            // Clear intervals
            if (state.demoInterval) {
                clearInterval(state.demoInterval);
                state.demoInterval = null;
            }
            
            if (state.sleepDetectionInterval) {
                clearInterval(state.sleepDetectionInterval);
                state.sleepDetectionInterval = null;
            }
            
            sleepDetection.style.display = 'none';
        }
        
        function startSleepDetection() {
            // Simulate sleep detection
            state.sleepDetectionInterval = setInterval(() => {
                // Randomly toggle sleep detection
                if (Math.random() < 0.1) { // 10% chance to show "sleeping"
                    sleepDetection.style.display = 'block';
                    
                    // Play alert sound
                    if ('Audio' in window) {
                        const audio = new Audio('data:audio/wav;base64,UklGRl9vT19XQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YU...');
                        audio.volume = 0.2;
                        audio.play().catch(e => console.log("Audio play failed:", e));
                    }
                    
                    setTimeout(() => {
                        sleepDetection.style.display = 'none';
                    }, 2000);
                }
            }, 5000);
        }
        
        function updateDemoStats() {
            // Simulate changing attention levels
            state.attentionLevel = Math.min(100, Math.max(0, state.attentionLevel + (Math.random() * 10 - 4)));
            state.focusTime++;
            
            // Randomly increment distractions
            if (Math.random() < 0.1) {
                state.distractions++;
            }
            
            // Update UI
            attentionLevelEl.textContent = `${Math.round(state.attentionLevel)}%`;
            focusTimeEl.textContent = `${state.focusTime}s`;
            distractionsEl.textContent = state.distractions;
        }
        
        function generateMeetingLink() {
            // In a real implementation, you would integrate with a video API like Zoom, Jitsi, or Daily.co
            // For demo purposes, we'll generate a random meeting ID
            const meetingId = Math.random().toString(36).substring(2, 10);
            return `https://meet.eduquest.demo/${meetingId}`;
        }
        
        function joinLiveClass() {
            const meetingLink = generateMeetingLink();
            alert(`In a complete implementation, this would redirect to: ${meetingLink}\n\nFor now, we'll open a new tab with a placeholder.`);
            window.open('https://meet.jit.si/EduQuestDemo', '_blank');
        }
    
        // Event Listeners
        document.getElementById('student-signup-btn').addEventListener('click', () => {
            showPage('signup');
        });
    
        document.getElementById('student-login-btn').addEventListener('click', () => {
            showPage('login');
        });
    
        document.getElementById('teacher-btn').addEventListener('click', () => {
            // In a real implementation, you would show a login form first
            // For demo purposes, we'll directly show the teacher portal
            showPage('teacher');
        });
    
        document.getElementById('back-to-home-from-signup').addEventListener('click', () => {
            showPage('home');
        });
        
        document.getElementById('back-to-home-from-login').addEventListener('click', () => {
            showPage('home');
        });
        
        document.getElementById('back-to-home-from-teacher').addEventListener('click', () => {
            showPage('home');
        });
        
        document.getElementById('back-to-dashboard-from-results').addEventListener('click', () => {
            showPage('dashboard');
        });
        
        document.getElementById('back-to-dashboard-from-demo').addEventListener('click', () => {
            showPage('dashboard');
        });
        
        document.getElementById('take-test-btn').addEventListener('click', () => {
            // Start the quiz
            state.currentQuiz = 'iq';
            state.currentQuestion = 0;
            state.answers = {};
            state.quizStarted = new Date();
            loadQuestion();
            showPage('quiz');
        });
        
        document.getElementById('take-demo-btn').addEventListener('click', () => {
            // Reset demo stats
            state.attentionLevel = 50;
            state.focusTime = 0;
            state.distractions = 0;
            attentionLevelEl.textContent = '0%';
            focusTimeEl.textContent = '0s';
            distractionsEl.textContent = '0';
            
            showPage('demo');
        });
        
        document.getElementById('logout-btn').addEventListener('click', () => {
            state.studentData = null;
            showPage('home');
        });
        
        startDemoBtn.addEventListener('click', startDemo);
        stopDemoBtn.addEventListener('click', stopDemo);
        joinClassBtn.addEventListener('click', joinLiveClass);
    
        // Phone number validation
        document.getElementById('phone').addEventListener('input', function() {
            const phoneError = document.getElementById('phone-error');
            if (this.value.length > 10) {
                this.value = this.value.slice(0, 10);
            }
            
            if (this.value.length !== 10 && this.value.length > 0) {
                phoneError.style.display = 'block';
                this.classList.add('invalid');
            } else {
                phoneError.style.display = 'none';
                this.classList.remove('invalid');
            }
        });
    
        // Signup form submission
        document.getElementById('signup-form').addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values
            const firstName = document.getElementById('firstName').value.trim();
            const lastName = document.getElementById('lastName').value.trim();
            const parentEmail = document.getElementById('parentEmail').value.trim();
            const password = document.getElementById('password').value.trim();
            const confirmPassword = document.getElementById('confirmPassword').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const grade = document.getElementById('grade').value;
            const studentEmail = document.getElementById('studentEmail').value.trim();
            
            // Validate form
            let isValid = true;
            
            if (!firstName) {
                document.getElementById('firstName-error').textContent = 'First name is required';
                document.getElementById('firstName-error').classList.remove('hidden');
                isValid = false;
            } else {
                document.getElementById('firstName-error').classList.add('hidden');
            }
            
            if (!lastName) {
                document.getElementById('lastName-error').textContent = 'Last name is required';
                document.getElementById('lastName-error').classList.remove('hidden');
                isValid = false;
            } else {
                document.getElementById('lastName-error').classList.add('hidden');
            }
            
            if (!parentEmail) {
                document.getElementById('parentEmail-error').textContent = 'Parent email is required';
                document.getElementById('parentEmail-error').classList.remove('hidden');
                isValid = false;
            } else {
                document.getElementById('parentEmail-error').classList.add('hidden');
            }
            
            if (!password) {
                document.getElementById('password-error').textContent = 'Password is required';
                document.getElementById('password-error').classList.remove('hidden');
                isValid = false;
            } else if (password.length < 6) {
                document.getElementById('password-error').textContent = 'Password must be at least 6 characters';
                document.getElementById('password-error').classList.remove('hidden');
                isValid = false;
            } else {
                document.getElementById('password-error').classList.add('hidden');
            }
            
            if (!confirmPassword) {
                document.getElementById('confirmPassword-error').textContent = 'Please confirm your password';
                document.getElementById('confirmPassword-error').classList.remove('hidden');
                isValid = false;
            } else if (confirmPassword !== password) {
                document.getElementById('confirmPassword-error').textContent = 'Passwords do not match';
                document.getElementById('confirmPassword-error').classList.remove('hidden');
                isValid = false;
            } else {
                document.getElementById('confirmPassword-error').classList.add('hidden');
            }
            
            if (!phone) {
                document.getElementById('phone-error').textContent = 'Phone number is required';
                document.getElementById('phone-error').style.display = 'block';
                document.getElementById('phone').classList.add('invalid');
                isValid = false;
            } else if (phone.length !== 10) {
                document.getElementById('phone-error').textContent = 'Phone number must be 10 digits';
                document.getElementById('phone-error').style.display = 'block';
                document.getElementById('phone').classList.add('invalid');
                isValid = false;
            } else {
                document.getElementById('phone-error').style.display = 'none';
                document.getElementById('phone').classList.remove('invalid');
            }
            
            if (!grade) {
                document.getElementById('grade-error').textContent = 'Please select your grade group';
                document.getElementById('grade-error').classList.remove('hidden');
                isValid = false;
            } else {
                document.getElementById('grade-error').classList.add('hidden');
            }
            
            if (isValid) {
                // Create student object
                const student = {
                    id: mockDatabase.students.length + 1,
                    first_name: firstName,
                    last_name: lastName,
                    parent_email: parentEmail,
                    student_email: studentEmail || null,
                    phone: phone,
                    grade_group: grade,
                    signup_date: new Date().toISOString(),
                    iq_score: null,
                    eq_score: null,
                    learning_pace: null,
                    mood_data: null
                };
                
                // Save to mock database
                mockDatabase.students.push(student);
                
                // Also add to users if student email was provided
                if (studentEmail) {
                    mockDatabase.users.push({
                        email: studentEmail,
                        password: password,
                        firstName: firstName,
                        lastName: lastName
                    });
                }
                
                // Always add parent as a user
                mockDatabase.users.push({
                    email: parentEmail,
                    password: password,
                    firstName: firstName,
                    lastName: lastName
                });
                
                // Save student data to state
                state.studentData = {
                    firstName,
                    lastName,
                    parentEmail,
                    studentEmail,
                    phone,
                    grade
                };
                
                state.gradeGroup = grade; // Set the grade group for quizzes
                
                // Redirect to login page with prefilled email
                alert('Registration successful! Please login with your parent email and password.');
                document.getElementById('loginEmail').value = parentEmail;
                showPage('login');
            }
        });
    
        // Login form submission
        document.getElementById('login-form').addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get form values
            const email = document.getElementById('loginEmail').value.trim();
            const password = document.getElementById('loginPassword').value.trim();
            
            // Validate form
            let isValid = true;
            
            if (!email) {
                document.getElementById('loginEmail-error').textContent = 'Parent email is required';
                document.getElementById('loginEmail-error').classList.remove('hidden');
                isValid = false;
            } else {
                document.getElementById('loginEmail-error').classList.add('hidden');
            }
            
            if (!password) {
                document.getElementById('loginPassword-error').textContent = 'Password is required';
                document.getElementById('loginPassword-error').classList.remove('hidden');
                isValid = false;
            } else {
                document.getElementById('loginPassword-error').classList.add('hidden');
            }
            
            if (isValid) {
                // Check credentials against mock database
                const user = mockDatabase.users.find(u => u.email === email && u.password === password);
                
                if (user) {
                    // Find student data in mock database
                    const student = mockDatabase.students.find(s => 
                        s.student_email === email || s.parent_email === email
                    );
                    
                    if (student) {
                        // Save user data
                        state.studentData = {
                            firstName: student.first_name,
                            lastName: student.last_name,
                            studentEmail: student.student_email,
                            parentEmail: student.parent_email,
                            phone: student.phone,
                            grade: student.grade_group
                        };
                        
                        state.gradeGroup = student.grade_group; // Set the grade group for quizzes
                        
                        // Show dashboard
                        showPage('dashboard');
                    } else {
                        alert('Student record not found. Please register first.');
                    }
                } else {
                    alert('Invalid email or password. Please try again.');
                }
            }
        });
    
        // Quiz Functions
        function loadQuestion() {
            const questions = state.questions[state.gradeGroup][state.currentQuiz];
            const currentQ = questions[state.currentQuestion];
            
            // Update UI
            document.getElementById('quiz-type').textContent = 
                state.currentQuiz === 'iq' ? 'IQ Quiz' : 'EQ Quiz';
                
            document.getElementById('quiz-progress').textContent = 
                `Question ${state.currentQuestion + 1} of ${questions.length}`;
                
            document.getElementById('question-text').textContent = currentQ.question;
            
            const optionsContainer = document.getElementById('options-container');
            optionsContainer.innerHTML = '';
            
            currentQ.options.forEach((option, i) => {
                const optionBtn = document.createElement('button');
                optionBtn.className = 'option-btn';
                optionBtn.dataset.option = i + 1;
                optionBtn.textContent = option;
                
                // Check if this option was previously selected
                if (state.answers[`${state.currentQuiz}-${state.currentQuestion}`] === option) {
                    optionBtn.classList.add('selected');
                }
                
                optionBtn.addEventListener('click', () => {
                    // Remove selected class from all options
                    document.querySelectorAll('.option-btn').forEach(btn => {
                        btn.classList.remove('selected');
                    });
                    
                    // Add selected class to clicked option
                    optionBtn.classList.add('selected');
                    
                    // Save answer
                    state.answers[`${state.currentQuiz}-${state.currentQuestion}`] = option;
                });
                
                optionsContainer.appendChild(optionBtn);
            });
            
            // Update navigation buttons
            document.getElementById('prev-btn').disabled = state.currentQuestion === 0 && state.currentQuiz === 'iq';
            
            if (state.currentQuestion === questions.length - 1 && state.currentQuiz === 'eq') {
                document.getElementById('next-btn').classList.add('hidden');
                document.getElementById('submit-quiz').classList.remove('hidden');
            } else {
                document.getElementById('next-btn').classList.remove('hidden');
                document.getElementById('submit-quiz').classList.add('hidden');
            }
        }
    
        document.getElementById('prev-btn').addEventListener('click', () => {
            if (state.currentQuestion > 0) {
                state.currentQuestion--;
            } else if (state.currentQuiz === 'eq') {
                state.currentQuiz = 'iq';
                state.currentQuestion = state.questions[state.gradeGroup]['iq'].length - 1;
            }
            loadQuestion();
        });
    
        document.getElementById('next-btn').addEventListener('click', () => {
            const questions = state.questions[state.gradeGroup][state.currentQuiz];
            
            if (state.currentQuestion < questions.length - 1) {
                state.currentQuestion++;
            } else if (state.currentQuiz === 'iq') {
                state.currentQuiz = 'eq';
                state.currentQuestion = 0;
                // Start mood detection when EQ quiz begins
                startMoodDetection();
                moodContainer.style.display = 'block';
            }
            loadQuestion();
        });
    
        document.getElementById('submit-quiz').addEventListener('click', () => {
            state.quizFinished = new Date();
            showResults();
        });
    
        function showResults() {
            // Calculate time taken
            const timeTaken = (state.quizFinished - state.quizStarted) / 1000; // in seconds
            const totalQuestions = 
                state.questions[state.gradeGroup]['iq'].length + 
                state.questions[state.gradeGroup]['eq'].length;
            const avgTimePerQuestion = timeTaken / totalQuestions;
            
            // Determine learning pace
            let learningPace;
            if (avgTimePerQuestion < 15) {
                learningPace = 'fast';
            } else if (avgTimePerQuestion > 30) {
                learningPace = 'slow';
            } else {
                learningPace = 'medium';
            }
            
            // Calculate IQ score
            const iqQuestions = state.questions[state.gradeGroup]['iq'];
            let iqScore = 0;
            iqQuestions.forEach((q, i) => {
                const userAnswer = state.answers[`iq-${i}`];
                if (userAnswer === q.answer) {
                    iqScore++;
                }
            });
            const iqPercentage = (iqScore / iqQuestions.length) * 100;
            
            // Calculate EQ score
            const eqQuestions = state.questions[state.gradeGroup]['eq'];
            let eqScore = 0;
            eqQuestions.forEach((q, i) => {
                const userAnswer = state.answers[`eq-${i}`];
                if (userAnswer === q.answer) {
                    eqScore++;
                }
            });
            const eqPercentage = (eqScore / eqQuestions.length) * 100;
            
            // Analyze mood data
            let moodAnalysis = "No mood data collected";
            let moodScore = 50; // Default neutral score
            
            if (state.moodData.length > 0) {
                const moodCounts = {
                    'Happy': 0,
                    'Neutral': 0,
                    'Sad': 0,
                    'Angry': 0,
                    'Surprised': 0
                };
                
                state.moodData.forEach(mood => {
                    moodCounts[mood] = (moodCounts[mood] || 0) + 1;
                });
                
                // Calculate mood score (Happy = 100, Neutral = 50, Sad/Angry = 0)
                const happyPercent = (moodCounts['Happy'] / state.moodData.length) * 100;
                const neutralPercent = (moodCounts['Neutral'] / state.moodData.length) * 50;
                const negativePercent = ((moodCounts['Sad'] + moodCounts['Angry']) / state.moodData.length) * 0;
                moodScore = happyPercent + neutralPercent + negativePercent;
                
                // Determine dominant mood
                let dominantMood = 'Neutral';
                let maxCount = 0;
                for (const mood in moodCounts) {
                    if (moodCounts[mood] > maxCount) {
                        maxCount = moodCounts[mood];
                        dominantMood = mood;
                    }
                }
                
                moodAnalysis = `
                    <p><strong>Dominant Mood:</strong> ${dominantMood}</p>
                    <p><strong>Mood Distribution:</strong></p>
                    <ul>
                        <li>Happy: ${((moodCounts['Happy'] / state.moodData.length) * 100).toFixed(1)}%</li>
                        <li>Neutral: ${((moodCounts['Neutral'] / state.moodData.length) * 100).toFixed(1)}%</li>
                        <li>Sad: ${((moodCounts['Sad'] / state.moodData.length) * 100).toFixed(1)}%</li>
                        <li>Angry: ${((moodCounts['Angry'] / state.moodData.length) * 100).toFixed(1)}%</li>
                        <li>Surprised: ${((moodCounts['Surprised'] / state.moodData.length) * 100).toFixed(1)}%</li>
                    </ul>
                    <p><strong>Attention Warnings:</strong> ${state.attentionWarnings}</p>
                `;
            }
            
            // Combine EQ score with mood score (50% each)
            const combinedEQScore = (eqPercentage * 0.5) + (moodScore * 0.5);
            
            // Update student record in mock database
            const studentIndex = mockDatabase.students.findIndex(s => 
                s.parent_email === state.studentData.parentEmail
            );
            
            if (studentIndex !== -1) {
                mockDatabase.students[studentIndex].iq_score = iqPercentage;
                mockDatabase.students[studentIndex].eq_score = combinedEQScore;
                mockDatabase.students[studentIndex].learning_pace = learningPace;
                mockDatabase.students[studentIndex].mood_data = state.moodData;
            }
            
            // Update UI
            document.getElementById('student-info').innerHTML = `
                <p><strong>Name:</strong> ${state.studentData.firstName} ${state.studentData.lastName}</p>
                <p><strong>Grade Group:</strong> ${state.gradeGroup}</p>
            `;
            
            const learningPaceElement = document.getElementById('learning-pace');
            learningPaceElement.textContent = `Your Learning Pace: ${learningPace.charAt(0).toUpperCase() + learningPace.slice(1)}`;
            learningPaceElement.className = `learning-pace pace-${learningPace}`;
            
            // Show IQ results
            const iqResultsContainer = document.getElementById('iq-results');
            iqResultsContainer.innerHTML = '';
            
            state.questions[state.gradeGroup]['iq'].forEach((q, i) => {
                const userAnswer = state.answers[`iq-${i}`];
                const isCorrect = userAnswer === q.answer;
                
                const resultItem = document.createElement('div');
                resultItem.className = 'result-item';
                resultItem.innerHTML = `
                    <p><strong>Question ${i + 1}:</strong> ${q.question}</p>
                    <p>Your answer: <span class="user-answer ${isCorrect ? 'correct' : 'incorrect'}">${userAnswer || 'Not answered'}</span></p>
                    ${!isCorrect ? `<p>Correct answer: <span class="correct-answer">${q.answer}</span></p>` : ''}
                `;
                
                iqResultsContainer.appendChild(resultItem);
            });
            
            // Show EQ results
            const eqResultsContainer = document.getElementById('eq-results');
            eqResultsContainer.innerHTML = '';
            
            state.questions[state.gradeGroup]['eq'].forEach((q, i) => {
                const userAnswer = state.answers[`eq-${i}`];
                const isCorrect = userAnswer === q.answer;
                
                const resultItem = document.createElement('div');
                resultItem.className = 'result-item';
                resultItem.innerHTML = `
                    <p><strong>Question ${i + 1}:</strong> ${q.question}</p>
                    <p>Your answer: <span class="user-answer ${isCorrect ? 'correct' : 'incorrect'}">${userAnswer || 'Not answered'}</span></p>
                    ${!isCorrect ? `<p>Correct answer: <span class="correct-answer">${q.answer}</span></p>` : ''}
                `;
                
                eqResultsContainer.appendChild(resultItem);
            });
    
            // Show mood results
            const moodResultsContainer = document.getElementById('mood-results');
            moodResultsContainer.innerHTML = `
                <div class="result-item">
                    <p><strong>IQ Quiz Score:</strong> ${iqPercentage.toFixed(1)}%</p>
                    <p><strong>EQ Quiz Score:</strong> ${eqPercentage.toFixed(1)}%</p>
                    <p><strong>Mood Score:</strong> ${moodScore.toFixed(1)}%</p>
                    <p><strong>Combined EQ Score:</strong> ${combinedEQScore.toFixed(1)}%</p>
                    ${moodAnalysis}
                </div>
            `;
            
            showPage('results');
            stopMoodDetection();
        }
    
        document.getElementById('restart-btn').addEventListener('click', () => {
            // Reset quiz state
            state.currentQuiz = 'iq';
            state.currentQuestion = 0;
            state.answers = {};
            state.moodData = [];
            state.attentionWarnings = 0;
            
            showPage('dashboard');
        });
    
        // Enhanced Chatbot functionality
        const chatbotToggle = document.getElementById('chatbot-toggle');
        const chatbotContainer = document.getElementById('chatbot-container');
        const chatbotClose = document.getElementById('chatbot-close');
        const chatbotInput = document.getElementById('chatbot-input');
        const chatbotSend = document.getElementById('chatbot-send');
        const chatbotMessages = document.getElementById('chatbot-messages');
        
        // Toggle chatbot visibility
        chatbotToggle.addEventListener('click', () => {
            chatbotContainer.classList.toggle('visible');
        });
        
        chatbotClose.addEventListener('click', () => {
            chatbotContainer.classList.remove('visible');
        });
        
        // Send message function
        function sendMessage() {
            const message = chatbotInput.value.trim();
            if (message) {
                // Add user message
                addMessage(message, 'user');
                chatbotInput.value = '';
                
                // Bot response
                setTimeout(() => {
                    const response = getBotResponse(message);
                    addMessage(response, 'bot');
                }, 500);
            }
        }
        
        // Add message to chat
        function addMessage(text, sender) {
            const messageDiv = document.createElement('div');
            messageDiv.classList.add('chatbot-message', `${sender}-message`);
            messageDiv.textContent = text;
            chatbotMessages.appendChild(messageDiv);
            chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        }
        
        // Get bot response
        function getBotResponse(message) {
            const lowerMessage = message.toLowerCase();
            
            if (lowerMessage.includes('help') || lowerMessage.includes('assist')) {
                return "Of course! I can help you with questions about the quizzes, registration process, or anything about EduQuest. What would you like to know?";
            } else if (lowerMessage.includes('register') || lowerMessage.includes('sign up')) {
                return "To register, click on 'Student Sign Up' on the home page and fill out the form with your details. You'll need your parent's email, phone number, and your grade group to get started!";
            } else if (lowerMessage.includes('login')) {
                return "If you already have an account, click on 'Student Login' to access your dashboard with motivational quotes and demo classes!";
            } else if (lowerMessage.includes('quiz') || lowerMessage.includes('test')) {
                return "EduQuest has two types of quizzes: IQ (intelligence) and EQ (emotional intelligence). After registration, you'll start with IQ questions, then move to EQ questions. Your results will show your learning pace!";
            } else if (lowerMessage.includes('grade') || lowerMessage.includes('age')) {
                return "We have quizzes for different grade groups: 1-3, 4-6, and 7-10. Choose the one that matches your current grade level for the best experience!";
            } else if (lowerMessage.includes('teacher') || lowerMessage.includes('educator')) {
                return "Teachers can login to view student progress and learning analytics. The teacher portal shows IQ/EQ scores and learning paces for all students.";
            } else if (lowerMessage.includes('hi') || lowerMessage.includes('hello') || lowerMessage.includes('hey')) {
                return "Hello there! I'm Kitty the Cat, your EduQuest helper. How can I make your learning journey more fun today?";
            } else if (lowerMessage.includes('result') || lowerMessage.includes('score')) {
                return "After completing both quizzes, you'll see your results page with your learning pace (fast, medium, or slow) and which answers you got right or wrong. It's not about scores, but about understanding how you learn best!";
            } else if (lowerMessage.includes('phone') || lowerMessage.includes('number')) {
                return "We need your phone number to contact you about your quiz results and learning progress. Don't worry, we'll keep your information safe!";
            } else if (lowerMessage.includes('about') || lowerMessage.includes('creators')) {
                return "EduQuest was created by Nishanth Keekan, Apoorva Bhat, Kritika Sharma, and Neeshith Sahal to make learning fun and interactive for students of all ages!";
            } else if (lowerMessage.includes('mood') || lowerMessage.includes('emotion')) {
                return "During the EQ quiz, we analyze your facial expressions to understand your emotional state. This helps us provide better feedback about your emotional intelligence!";
            } else if (lowerMessage.includes('quote') || lowerMessage.includes('motivation')) {
                return "Every time you login, you'll see a new motivational quote to inspire your learning journey!";
            } else if (lowerMessage.includes('demo') || lowerMessage.includes('class')) {
                return "After logging in, you can try our demo class which includes face recognition and sleep tracking to enhance your learning experience!";
            } else {
                return "I'm a friendly cat who loves learning! Could you ask me something about EduQuest? I can tell you about registration, quizzes, or your results!";
            }
        }
        
        // Event listeners
        chatbotSend.addEventListener('click', sendMessage);
        chatbotInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    
        // Make the cat mascot move around occasionally
        function moveCatMascot() {
            const cat = document.getElementById('chatbot-toggle');
            const viewportWidth = window.innerWidth;
            const viewportHeight = window.innerHeight;
            
            // Only move if the chatbot is not open
            if (!chatbotContainer.classList.contains('visible')) {
                const newX = Math.random() * (viewportWidth - 100);
                const newY = Math.random() * (viewportHeight - 100);
                
                cat.style.transition = 'all 2s ease-in-out';
                cat.style.right = `auto`;
                cat.style.bottom = `auto`;
                cat.style.left = `${newX}px`;
                cat.style.top = `${newY}px`;
                
                // Reset position after animation
                setTimeout(() => {
                    cat.style.transition = 'none';
                    cat.style.right = '20px';
                    cat.style.bottom = '20px';
                    cat.style.left = 'auto';
                    cat.style.top = 'auto';
                }, 2000);
            }
            
            // Schedule next movement
            setTimeout(moveCatMascot, 15000 + Math.random() * 15000);
        }
        
        // Teacher Portal Functions
        const studentsTableBody = document.getElementById('students-table-body');
        const studentSearch = document.getElementById('student-search');
        const searchBtn = document.getElementById('search-btn');
        const refreshBtn = document.getElementById('refresh-students');
        const prevPageBtn = document.getElementById('prev-page');
        const nextPageBtn = document.getElementById('next-page');
        const pageInfo = document.getElementById('page-info');
        const totalStudentsEl = document.getElementById('total-students');
        const avgIqEl = document.getElementById('avg-iq');
        const avgEqEl = document.getElementById('avg-eq');
        const fastLearnersEl = document.getElementById('fast-learners');
        const studentModal = document.getElementById('student-modal');
        const closeModalBtn = document.getElementById('close-modal');
        
        // Current page state
        let currentPage = 1;
        const studentsPerPage = 5;
        let allStudents = [];
        
        // Initialize the portal
        document.addEventListener('DOMContentLoaded', () => {
            // For demo purposes, use mock database
            allStudents = mockDatabase.students;
            updateDashboardStats();
            renderStudentsTable();
            
            // Start the cat movement after initial delay
            setTimeout(moveCatMascot, 10000);
        });
        
        // Event listeners for teacher portal
        studentSearch.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                searchStudents();
            }
        });
        
        searchBtn.addEventListener('click', searchStudents);
        refreshBtn.addEventListener('click', loadStudents);
        prevPageBtn.addEventListener('click', goToPrevPage);
        nextPageBtn.addEventListener('click', goToNextPage);
        closeModalBtn.addEventListener('click', closeModal);
        
        // Contact parent button functionality
        document.getElementById('contact-parent').addEventListener('click', () => {
            const email = document.getElementById('detail-parent-email').textContent;
            if (email && email !== 'N/A') {
                window.open(`mailto:${email}?subject=About your child's EduQuest results`, '_blank');
            } else {
                alert('No parent email available for this student.');
            }
        });
        
        // Download report button functionality
        document.getElementById('download-report').addEventListener('click', () => {
            alert('In a complete implementation, this would generate and download a PDF report.');
        });
        
        // Functions for teacher portal
        function fetchStudents() {
            // In a real implementation, you would fetch from your API
            // For demo, use our mock database
            allStudents = mockDatabase.students;
            updateDashboardStats();
            renderStudentsTable();
        }
        
        function loadStudents() {
            // Show loading state
            studentsTableBody.innerHTML = '<tr><td colspan="9" class="no-students">Loading students...</td></tr>';
            
            // Refresh button animation
            refreshBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Refreshing';
            
            // Simulate API call delay
            setTimeout(() => {
                fetchStudents();
                refreshBtn.innerHTML = '<i class="fas fa-sync-alt"></i> Refresh';
            }, 1000);
        }
        
        function searchStudents() {
            const searchTerm = studentSearch.value.trim().toLowerCase();
            
            if (searchTerm === '') {
                loadStudents();
                return;
            }
            
            // Show loading state
            studentsTableBody.innerHTML = '<tr><td colspan="9" class="no-students">Searching students...</td></tr>';
            
            // Filter the mock database
            const filteredStudents = mockDatabase.students.filter(student => 
                student.first_name.toLowerCase().includes(searchTerm) ||
                student.last_name.toLowerCase().includes(searchTerm) ||
                student.parent_email.toLowerCase().includes(searchTerm) ||
                (student.student_email && student.student_email.toLowerCase().includes(searchTerm)) ||
                student.grade_group.includes(searchTerm)
            );
            
            currentPage = 1;
            allStudents = filteredStudents;
            updateDashboardStats();
            renderStudentsTable();
        }
        
        function updateDashboardStats() {
            totalStudentsEl.textContent = allStudents.length;
            
            // Calculate average IQ score
            const iqScores = allStudents.filter(s => s.iq_score !== null && s.iq_score !== undefined).map(s => s.iq_score);
            const avgIq = iqScores.length > 0 ? 
                (iqScores.reduce((a, b) => a + b, 0) / iqScores.length) : 0;
            avgIqEl.textContent = avgIq.toFixed(1);
            
            // Calculate average EQ score
            const eqScores = allStudents.filter(s => s.eq_score !== null && s.eq_score !== undefined).map(s => s.eq_score);
            const avgEq = eqScores.length > 0 ? 
                (eqScores.reduce((a, b) => a + b, 0) / eqScores.length) : 0;
            avgEqEl.textContent = avgEq.toFixed(1);
            
            // Count fast learners
            const fastLearners = allStudents.filter(s => s.learning_pace === 'fast').length;
            fastLearnersEl.textContent = fastLearners;
        }
        
        function renderStudentsTable() {
            studentsTableBody.innerHTML = '';
            
            const startIndex = (currentPage - 1) * studentsPerPage;
            const endIndex = Math.min(startIndex + studentsPerPage, allStudents.length);
            const studentsToShow = allStudents.slice(startIndex, endIndex);
            
            if (studentsToShow.length === 0) {
                const row = document.createElement('tr');
                row.innerHTML = `<td colspan="9" class="no-students">No students found</td>`;
                studentsTableBody.appendChild(row);
            } else {
                studentsToShow.forEach((student, index) => {
                    const row = document.createElement('tr');
                    row.style.animationDelay = `${index * 0.05}s`;
                    row.classList.add('animated-row');
                    
                    row.innerHTML = `
                        <td>${student.id}</td>
                        <td>${student.first_name} ${student.last_name}</td>
                        <td>Grade ${student.grade_group}</td>
                        <td>${student.parent_email}</td>
                        <td>${student.signup_date || 'N/A'}</td>
                        <td>${student.iq_score !== null && student.iq_score !== undefined ? student.iq_score.toFixed(1) : '--'}</td>
                        <td>${student.eq_score !== null && student.eq_score !== undefined ? student.eq_score.toFixed(1) : '--'}</td>
                        <td>
                            <span class="pace-cell pace-${student.learning_pace || 'medium'}">
                                ${student.learning_pace || 'N/A'}
                            </span>
                        </td>
                        <td>
                            <button class="action-btn view-details" data-id="${student.id}">
                                <i class="fas fa-eye"></i> View
                            </button>
                        </td>
                    `;
                    studentsTableBody.appendChild(row);
                });
                
                // Add event listeners to view buttons
                document.querySelectorAll('.view-details').forEach(btn => {
                    btn.addEventListener('click', () => {
                        const studentId = parseInt(btn.getAttribute('data-id'));
                        showStudentDetails(studentId);
                    });
                });
            }
            
            // Update pagination controls
            updatePaginationControls();
        }
        
        function updatePaginationControls() {
            const totalPages = Math.ceil(allStudents.length / studentsPerPage);
            
            pageInfo.textContent = `Page ${currentPage} of ${totalPages}`;
            prevPageBtn.disabled = currentPage <= 1;
            nextPageBtn.disabled = currentPage >= totalPages;
        }
        
        function goToPrevPage() {
            if (currentPage > 1) {
                currentPage--;
                renderStudentsTable();
            }
        }
        
        function goToNextPage() {
            const totalPages = Math.ceil(allStudents.length / studentsPerPage);
            if (currentPage < totalPages) {
                currentPage++;
                renderStudentsTable();
            }
        }
        
        function showStudentDetails(studentId) {
            // Find student in mock database
            const student = mockDatabase.students.find(s => s.id === studentId);
            
            if (student) {
                // Update modal with student details
                document.getElementById('detail-name').textContent = 
                    `${student.first_name} ${student.last_name}`;
                document.getElementById('detail-grade').textContent = 
                    `Grade ${student.grade_group}`;
                document.getElementById('detail-parent-email').textContent = 
                    student.parent_email;
                document.getElementById('detail-student-email').textContent = 
                    student.student_email || 'N/A';
                document.getElementById('detail-phone').textContent = 
                    student.phone || 'N/A';
                document.getElementById('detail-signup-date').textContent = 
                    student.signup_date || 'N/A';
                document.getElementById('detail-iq-score').textContent = 
                    student.iq_score !== null && student.iq_score !== undefined ? student.iq_score.toFixed(1) : '--';
                document.getElementById('detail-eq-score').textContent = 
                    student.eq_score !== null && student.eq_score !== undefined ? student.eq_score.toFixed(1) : '--';
                
                const paceValue = document.getElementById('detail-pace');
                paceValue.textContent = student.learning_pace || '--';
                paceValue.className = 'pace-value';
                if (student.learning_pace) {
                    paceValue.classList.add(`pace-${student.learning_pace}`);
                }
                
                // Update mood analysis
                const moodDetails = document.getElementById('mood-details');
                moodDetails.innerHTML = '';
                
                if (student.mood_data) {
                    // Count mood occurrences
                    const moodCounts = {};
                    student.mood_data.forEach(mood => {
                        moodCounts[mood] = (moodCounts[mood] || 0) + 1;
                    });
                    
                    // Calculate percentages
                    const totalMoods = student.mood_data.length;
                    for (const mood in moodCounts) {
                        const percentage = ((moodCounts[mood] / totalMoods) * 100).toFixed(1);
                        
                        const moodItem = document.createElement('div');
                        moodItem.className = 'mood-item';
                        moodItem.innerHTML = `
                            <div class="mood-type">${mood}</div>
                            <div class="mood-percentage">${percentage}%</div>
                        `;
                        moodDetails.appendChild(moodItem);
                    }
                } else {
                    document.getElementById('mood-chart').innerHTML = '<p>No mood data available</p>';
                    moodDetails.innerHTML = '<p>No mood analysis data was collected for this student.</p>';
                }
                
                // Show modal
                studentModal.classList.add('visible');
            } else {
                alert('Student details not found.');
            }
        }
        
        function closeModal() {
            studentModal.classList.remove('visible');
        }