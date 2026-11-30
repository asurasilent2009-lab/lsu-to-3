import * as THREE from 'three';

        /**
         * ====================================================================
         * 1. SYNTHESIZED WEB AUDIO SOUND ENGINE
         * ====================================================================
         */
        class SoundEffects {
            constructor() {
                this.ctx = null;
                this.enabled = true;
            }

            ensureContext() {
                if (!this.ctx) {
                    const AudioCtx = window.AudioContext || window.webkitAudioContext;
                    this.ctx = new AudioCtx();
                }
                if (this.ctx.state === 'suspended') {
                    this.ctx.resume();
                }
            }

            toggle() {
                this.enabled = !this.enabled;
                return this.enabled;
            }

            playGunshot() {
                if (!this.enabled) return;
                this.ensureContext();
                const now = this.ctx.currentTime;

                // Supersonic crack (filtered white noise)
                const len = Math.floor(this.ctx.sampleRate * 0.22);
                const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
                const data = buf.getChannelData(0);
                for (let i = 0; i < len; i++) {
                    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (this.ctx.sampleRate * 0.032));
                }
                const noise = this.ctx.createBufferSource();
                noise.buffer = buf;

                const filter = this.ctx.createBiquadFilter();
                filter.type = 'bandpass';
                filter.frequency.setValueAtTime(1600, now);
                filter.Q.setValueAtTime(0.7, now);

                const gain = this.ctx.createGain();
                gain.gain.setValueAtTime(0.85, now);
                gain.gain.exponentialRampToValueAtTime(0.008, now + 0.21);

                noise.connect(filter);
                filter.connect(gain);
                gain.connect(this.ctx.destination);
                noise.start(now);

                // Chamber punch
                const osc = this.ctx.createOscillator();
                const oGain = this.ctx.createGain();
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(195, now);
                osc.frequency.exponentialRampToValueAtTime(38, now + 0.14);
                oGain.gain.setValueAtTime(0.7, now);
                oGain.gain.exponentialRampToValueAtTime(0.008, now + 0.15);

                osc.connect(oGain);
                oGain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + 0.16);
            }

            playShellClink() {
                if (!this.enabled) return;
                this.ensureContext();
                const now = this.ctx.currentTime;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(3400 + Math.random() * 600, now);
                gain.gain.setValueAtTime(0.06, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + 0.07);
            }

            playTargetClang() {
                if (!this.enabled) return;
                this.ensureContext();
                const now = this.ctx.currentTime;
                [880, 1318.5, 1760].forEach((freq, idx) => {
                    const osc = this.ctx.createOscillator();
                    const gain = this.ctx.createGain();
                    osc.type = idx === 0 ? 'triangle' : 'sine';
                    osc.frequency.setValueAtTime(freq, now);
                    gain.gain.setValueAtTime(0.24 / (idx + 1), now);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
                    osc.connect(gain);
                    gain.connect(this.ctx.destination);
                    osc.start(now);
                    osc.stop(now + 0.46);
                });
            }

            playTargetPopUp() {
                if (!this.enabled) return;
                this.ensureContext();
                const now = this.ctx.currentTime;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(220, now);
                osc.frequency.exponentialRampToValueAtTime(480, now + 0.14);
                gain.gain.setValueAtTime(0.12, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + 0.16);
            }

            playCorrect() {
                if (!this.enabled) return;
                this.ensureContext();
                const now = this.ctx.currentTime;
                [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
                    const osc = this.ctx.createOscillator();
                    const gain = this.ctx.createGain();
                    osc.type = 'sine';
                    osc.frequency.setValueAtTime(freq, now + i * 0.06);
                    gain.gain.setValueAtTime(0.2, now + i * 0.06);
                    gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.5);
                    osc.connect(gain);
                    gain.connect(this.ctx.destination);
                    osc.start(now + i * 0.06);
                    osc.stop(now + i * 0.06 + 0.52);
                });
            }

            playWrong() {
                if (!this.enabled) return;
                this.ensureContext();
                const now = this.ctx.currentTime;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = 'sawtooth';
                osc.frequency.setValueAtTime(150, now);
                osc.frequency.linearRampToValueAtTime(95, now + 0.35);

                const filter = this.ctx.createBiquadFilter();
                filter.type = 'lowpass';
                filter.frequency.setValueAtTime(450, now);

                gain.gain.setValueAtTime(0.28, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);

                osc.connect(filter);
                filter.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + 0.38);
            }
        }

        /**
         * ====================================================================
         * 2. CURATED HISTORY QUESTION BANK (Vietnamese & World History)
         * ====================================================================
         */
        const DEFAULT_QUESTIONS = [
            {
                category: "Vietnamese History",
                question: "Which Vietnamese general defeated the Southern Han fleet on the Bạch Đằng River in 938 CE using iron-tipped wooden stakes?",
                options: ["Ngô Quyền", "Trần Hưng Đạo", "Lê Lợi", "Lý Thường Kiệt"],
                correct: 0
            },
            {
                category: "Vietnamese History",
                question: "In 40 CE, which two heroic sisters led the first major uprising against Eastern Han rule in Vietnam?",
                options: ["The Trưng Sisters", "Lady Triệu & Bùi Thị Xuân", "Princess Huyền Trân & Ngọc Hân", "Ỷ Lan & Dương Vân Nga"],
                correct: 0
            },
            {
                category: "Vietnamese History",
                question: "Which Supreme Commander led Đại Việt to three historic victories against the Mongol invasions in the 13th century?",
                options: ["Trần Hưng Đạo", "Quang Trung", "Đinh Bộ Lĩnh", "Lý Công Uẩn"],
                correct: 0
            },
            {
                category: "Vietnamese History",
                question: "In 1010 CE, Emperor Lý Thái Tổ relocated the capital to Thăng Long (modern-day Hanoi). What does 'Thăng Long' translate to?",
                options: ["Ascending Dragon", "Golden Turtle", "Peaceful Lotus", "Jade Mountain"],
                correct: 0
            },
            {
                category: "Vietnamese History",
                question: "Which 15th-century leader founded the Later Lê Dynasty after liberating Đại Việt from Ming occupation?",
                options: ["Lê Lợi", "Nguyễn Huệ", "Hồ Quý Ly", "Gia Long"],
                correct: 0
            },
            {
                category: "Vietnamese History",
                question: "Emperor Quang Trung (Nguyễn Huệ) achieved a rapid victory during Tết of 1789 at which famous battle?",
                options: ["Ngọc Hồi – Đống Đa", "Chi Lăng", "Rạch Gầm – Xoài Mút", "Điện Biên Phủ"],
                correct: 0
            },
            {
                category: "Vietnamese History",
                question: "Founded in 1070 in Hanoi, what was Vietnam's first national university called?",
                options: ["Văn Miếu – Quốc Tử Giám", "Chùa Một Cột", "Hoàng Thành Thăng Long", "Kinh Thành Huế"],
                correct: 0
            },
            {
                category: "Vietnamese History",
                question: "Which historic port town in Central Vietnam thrived as an international trading hub from the 15th to 19th centuries?",
                options: ["Hội An", "Hải Phòng", "Vũng Tàu", "Cần Thơ"],
                correct: 0
            },
            {
                category: "World History",
                question: "Which ancient Babylonian king is renowned for inscribing one of the earliest surviving written legal codes?",
                options: ["Hammurabi", "Nebuchadnezzar II", "Sargon of Akkad", "Cyrus the Great"],
                correct: 0
            },
            {
                category: "World History",
                question: "Around 1440, which German inventor transformed European knowledge sharing with the movable-type printing press?",
                options: ["Johannes Gutenberg", "Leonardo da Vinci", "Galileo Galilei", "Nicolaus Copernicus"],
                correct: 0
            },
            {
                category: "World History",
                question: "Which network of Eurasian trade routes linked Han Dynasty China with the Mediterranean world?",
                options: ["The Silk Road", "The Amber Road", "The Royal Road", "The Spice Triangle"],
                correct: 0
            },
            {
                category: "World History",
                question: "What was the formal writing system of ancient Egypt that combined logographic and alphabetic symbols?",
                options: ["Hieroglyphics", "Cuneiform", "Linear B", "Sanskrit"],
                correct: 0
            },
            {
                category: "World History",
                question: "Which 1215 English royal charter established the principle that even the monarch is subject to the law?",
                options: ["Magna Carta", "Domesday Book", "Bill of Rights", "Edict of Nantes"],
                correct: 0
            },
            {
                category: "World History",
                question: "Which 15th-century Incan citadel sits high in the Peruvian Andes and remained hidden from Spanish conquistadors?",
                options: ["Machu Picchu", "Chichén Itzá", "Tenochtitlán", "Teotihuacán"],
                correct: 0
            },
            {
                category: "World History",
                question: "Who became the first human to orbit Earth aboard Vostok 1 on April 12, 1961?",
                options: ["Yuri Gagarin", "Neil Armstrong", "John Glenn", "Valentina Tereshkova"],
                correct: 0
            },
            {
                category: "World History",
                question: "Which Italian Renaissance polymath painted the Mona Lisa and designed early concepts for helicopters and tanks?",
                options: ["Leonardo da Vinci", "Michelangelo", "Raphael", "Donatello"],
                correct: 0
            }
        ];

        /**
         * ====================================================================
         * 3. 3D FIRST-PERSON SHOOTING RANGE APPLICATION (THREE.JS)
         * ====================================================================
         */
        class HistoryShootingRange3D {
            constructor() {
                this.container = document.getElementById('canvas-container');
                this.sound = new SoundEffects();

                // Game State
                this.score = 0;
                this.streak = 0;
                this.targetsHit = 0;
                this.isQuestionOpen = false;
                this.isCustomOpen = false;
                this.activeQuestion = null;

                // Persistent Custom Q&A State ('builtin' | 'custom' | 'both')
                this.storageKey = 'history_range_3d_custom_qa_v1';
                this.poolMode = 'builtin';
                this.customQuestions = [];
                this.editingIndex = null;
                this.loadSavedCustomQA();

                this.questionPool = this.buildActivePool();
                this.usedIndices = new Set();

                // Camera Aiming State (Yaw & Pitch in radians)
                this.yaw = 0;
                this.pitch = -0.02;
                this.targetYaw = 0;
                this.targetPitch = -0.02;
                this.isPointerLocked = false;

                // Weapon Recoil & Sway State
                this.recoilZ = 0;
                this.recoilPitch = 0;
                this.muzzleFlashTime = 0;
                this.swayTime = 0;

                // 3D Collections
                this.targets = [];
                this.targetHitMeshes = [];
                this.particles = [];
                this.shellCasings = [];

                // Raycaster
                this.raycaster = new THREE.Raycaster();
                this.centerNDC = new THREE.Vector2(0, 0);

                // Initialize 3D Scene, Range, Rifle, Targets & Events
                this.initThree();
                this.buildEnvironment();
                this.buildFirstPersonRifle();
                this.spawnAllTargets();
                this.bindEvents();
                this.syncCustomEditorUI();
                this.updateHUD();

                this.clock = new THREE.Clock();
                this.animate();
            }

            /**
             * Load & Persist Custom Q&A and Pool Mode via localStorage
             */
            loadSavedCustomQA() {
                try {
                    const raw = localStorage.getItem(this.storageKey);
                    if (!raw) return;
                    const parsed = JSON.parse(raw);
                    if (Array.isArray(parsed.customQuestions)) {
                        this.customQuestions = parsed.customQuestions.filter(q =>
                            q && typeof q.question === 'string' && Array.isArray(q.options) && q.options.length >= 2
                        );
                    }
                    if (['builtin', 'custom', 'both'].includes(parsed.poolMode)) {
                        this.poolMode = parsed.poolMode;
                    }
                } catch (_) {
                    // Fallback gracefully if storage is unavailable
                }
            }

            saveToLocalStorage() {
                try {
                    localStorage.setItem(this.storageKey, JSON.stringify({
                        poolMode: this.poolMode,
                        customQuestions: this.customQuestions
                    }));
                } catch (_) {}
            }

            buildActivePool() {
                if (this.poolMode === 'custom') {
                    return this.customQuestions.length > 0 ? [...this.customQuestions] : [...DEFAULT_QUESTIONS];
                }
                if (this.poolMode === 'both') {
                    return [...DEFAULT_QUESTIONS, ...this.customQuestions];
                }
                return [...DEFAULT_QUESTIONS];
            }

            setCustomStatus(msg, isError = false) {
                const el = document.getElementById('custom-status');
                el.textContent = msg;
                el.className = `text-sm font-semibold min-h-[20px] flex-1 ${isError ? 'text-rose-300' : 'text-emerald-300'}`;
            }

            /**
             * Parse One-Line Quick Add String:
             * Supports:
             * - "Question | Opt A | Opt B | Opt C | Opt D | Correct (A-D)"
             * - "Question | Opt A | Opt B | ..." (defaults correct to A)
             */
            parseQuickAddLine(line) {
                const parts = line.split('|').map(p => p.trim()).filter(Boolean);
                if (parts.length < 3) {
                    return { error: 'Enter at least a Question and 2 options separated by "|".' };
                }

                const question = parts[0];
                let correctIdx = 0;
                let optionParts = parts.slice(1);

                // Check if trailing token is a single answer letter A-D (or "Ans: A")
                const last = optionParts[optionParts.length - 1];
                const ansMatch = last.match(/^(?:ans(?:wer)?\s*[:\-]?\s*)?([A-Da-d])$/i);
                if (ansMatch && optionParts.length >= 3) {
                    correctIdx = ansMatch[1].toUpperCase().charCodeAt(0) - 65;
                    optionParts = optionParts.slice(0, -1);
                }

                const options = optionParts.slice(0, 4).map(opt => opt.replace(/^[A-Da-d]\)\s*/, '').trim()).filter(Boolean);
                if (options.length < 2) {
                    return { error: 'Please provide at least 2 answer choices.' };
                }
                if (correctIdx >= options.length) {
                    correctIdx = 0;
                }

                return {
                    item: {
                        category: 'Custom Q&A',
                        question,
                        options,
                        correct: correctIdx
                    }
                };
            }

            /**
             * Parse Bulk Paste Lines:
             * Supports:
             * 1) "Q: ... | A) ... | B) ... | C) ... | D) ... | Ans: A"
             * 2) "Question? -> Right Answer, Wrong 1, Wrong 2, Wrong 3"
             */
            parseBulkLines(rawText) {
                const lines = rawText.split('\n').map(l => l.trim()).filter(Boolean);
                if (lines.length === 0) {
                    return { items: [], errors: ['Paste at least one question line first.'] };
                }

                const items = [];
                const errors = [];

                lines.forEach((line, index) => {
                    const lineNum = index + 1;

                    // Format 2: Arrow format "Question -> Right, Wrong1, Wrong2, Wrong3"
                    if (line.includes('->')) {
                        const [qPart, choicesPart] = line.split('->').map(s => s.trim());
                        const cleanQ = qPart.replace(/^Q\s*[:\-]\s*/i, '').trim();
                        const choices = choicesPart.split(',').map(s => s.trim()).filter(Boolean);
                        if (!cleanQ || choices.length < 2) {
                            errors.push(`Line ${lineNum}: Needs question before "->" and at least 2 choices after.`);
                            return;
                        }
                        const rightAnswer = choices[0];
                        const shuffled = [...choices.slice(0, 4)];
                        for (let i = shuffled.length - 1; i > 0; i--) {
                            const j = Math.floor(Math.random() * (i + 1));
                            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
                        }
                        const correctIdx = shuffled.indexOf(rightAnswer);
                        items.push({
                            category: 'Custom Q&A',
                            question: cleanQ,
                            options: shuffled,
                            correct: correctIdx >= 0 ? correctIdx : 0
                        });
                        return;
                    }

                    // Format 1: Pipe format with optional "Q:" and "Ans: X"
                    const rawParts = line.split('|').map(s => s.trim()).filter(Boolean);
                    if (rawParts.length < 3) {
                        errors.push(`Line ${lineNum}: Incomplete line — use "|" or "->" separators.`);
                        return;
                    }

                    let correctIdx = 0;
                    const lastPart = rawParts[rawParts.length - 1];
                    const ansMatch = lastPart.match(/^(?:ans(?:wer)?\s*[:\-]?\s*)?([A-Da-d])$/i);
                    let optionTokens = rawParts.slice(1);
                    if (ansMatch) {
                        correctIdx = ansMatch[1].toUpperCase().charCodeAt(0) - 65;
                        optionTokens = optionTokens.slice(0, -1);
                    }

                    const question = rawParts[0].replace(/^Q\s*[:\-]\s*/i, '').trim();
                    const options = optionTokens.slice(0, 4).map(opt => opt.replace(/^[A-Da-d]\)\s*/, '').trim()).filter(Boolean);

                    if (!question || options.length < 2) {
                        errors.push(`Line ${lineNum}: Missing question or at least 2 options.`);
                        return;
                    }
                    if (correctIdx >= options.length) {
                        correctIdx = 0;
                    }

                    items.push({
                        category: 'Custom Q&A',
                        question,
                        options,
                        correct: correctIdx
                    });
                });

                return { items, errors };
            }

            /**
             * Render Custom Questions List, Mode Buttons & Form Inputs
             */
            syncCustomEditorUI() {
                // Highlight active pool mode pill
                document.querySelectorAll('.pool-mode-btn').forEach(btn => {
                    const isSelected = btn.dataset.poolMode === this.poolMode;
                    btn.className = `pool-mode-btn px-3.5 py-2 rounded-lg text-sm font-bold transition cursor-pointer ${
                        isSelected
                            ? 'bg-amber-400 text-slate-950 shadow'
                            : 'text-white/75 hover:text-white hover:bg-white/10'
                    }`;
                });

                document.getElementById('custom-count').textContent = this.customQuestions.length;

                const listEl = document.getElementById('custom-card-list');
                listEl.innerHTML = '';

                if (this.customQuestions.length === 0) {
                    listEl.innerHTML = `
                        <div class="text-center py-8 px-3 text-sm text-white/60">
                            No custom questions yet. Add one above or paste lines in <span class="text-amber-300 font-semibold">Bulk Paste Text</span>.
                        </div>
                    `;
                    return;
                }

                const letters = ['A', 'B', 'C', 'D'];
                this.customQuestions.forEach((item, idx) => {
                    const row = document.createElement('div');
                    row.className = 'bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl p-3 flex items-start justify-between gap-2.5 transition';

                    const safeRight = item.options[item.correct] ?? item.options[0];
                    const rightLetter = letters[item.correct] ?? 'A';

                    row.innerHTML = `
                        <div class="min-w-0 flex-1">
                            <div class="text-sm sm:text-base font-bold text-white truncate" title="${item.question.replace(/"/g, '&quot;')}">${idx + 1}. ${item.question}</div>
                            <div class="text-xs sm:text-sm text-emerald-300/90 mt-0.5 truncate">Answer (${rightLetter}): ${safeRight}</div>
                        </div>
                        <div class="flex items-center gap-1.5 shrink-0">
                            <button type="button" data-action="preview" data-idx="${idx}" class="px-2.5 py-1.5 rounded-lg bg-sky-400/15 hover:bg-sky-400/30 text-sky-200 text-xs sm:text-sm font-bold cursor-pointer" title="Preview card">Test</button>
                            <button type="button" data-action="edit" data-idx="${idx}" class="px-2.5 py-1.5 rounded-lg bg-amber-400/15 hover:bg-amber-400/30 text-amber-200 text-xs sm:text-sm font-bold cursor-pointer" title="Edit in form">Edit</button>
                            <button type="button" data-action="delete" data-idx="${idx}" class="px-2.5 py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/30 text-rose-200 text-xs sm:text-sm font-bold cursor-pointer" title="Delete">✕</button>
                        </div>
                    `;

                    row.querySelector('[data-action="preview"]').addEventListener('click', () => {
                        this.closeCustomEditor(false);
                        this.openHistoryQuestion(item);
                    });

                    row.querySelector('[data-action="edit"]').addEventListener('click', () => {
                        this.startEditingCard(idx);
                    });

                    row.querySelector('[data-action="delete"]').addEventListener('click', () => {
                        this.customQuestions.splice(idx, 1);
                        if (this.editingIndex === idx) {
                            this.resetVisualForm();
                        }
                        this.saveToLocalStorage();
                        this.syncCustomEditorUI();
                        this.setCustomStatus('Deleted custom question.');
                    });

                    listEl.appendChild(row);
                });
            }

            startEditingCard(idx) {
                const item = this.customQuestions[idx];
                if (!item) return;
                this.editingIndex = idx;

                // Switch to visual form tab
                document.getElementById('tab-visual-form').click();
                document.getElementById('form-mode-label').textContent = `Editing Card #${idx + 1}`;
                document.getElementById('btn-cancel-edit').classList.remove('hidden');
                document.getElementById('btn-save-card').textContent = 'Update Question';

                document.getElementById('form-question').value = item.question;
                for (let i = 0; i < 4; i++) {
                    document.getElementById(`form-opt-${i}`).value = item.options[i] || '';
                }
                const radio = document.querySelector(`input[name="correct-choice"][value="${item.correct || 0}"]`);
                if (radio) radio.checked = true;
            }

            resetVisualForm() {
                this.editingIndex = null;
                document.getElementById('form-mode-label').textContent = 'New Question Card';
                document.getElementById('btn-cancel-edit').classList.add('hidden');
                document.getElementById('btn-save-card').textContent = 'Add Question';
                document.getElementById('form-question').value = '';
                for (let i = 0; i < 4; i++) {
                    document.getElementById(`form-opt-${i}`).value = '';
                }
                const firstRadio = document.querySelector('input[name="correct-choice"][value="0"]');
                if (firstRadio) firstRadio.checked = true;
            }

            openCustomEditor() {
                this.isCustomOpen = true;
                if (document.pointerLockElement) {
                    document.exitPointerLock();
                }
                this.syncCustomEditorUI();
                this.setCustomStatus('');
                document.getElementById('custom-drawer').classList.remove('hidden');
                setTimeout(() => document.getElementById('quick-add-input').focus(), 60);
            }

            closeCustomEditor(applyPool = true) {
                document.getElementById('custom-drawer').classList.add('hidden');
                this.isCustomOpen = false;
                if (applyPool) {
                    this.saveToLocalStorage();
                    this.questionPool = this.buildActivePool();
                    this.usedIndices.clear();
                    this.updateHUD();
                }
            }

            /**
             * Build Detailed 3D First-Person Rifle Attached to Camera
             */
            buildFirstPersonRifle() {
                this.gunGroup = new THREE.Group();
                // Position in bottom-right foreground of player's view
                this.gunBasePos = new THREE.Vector3(0.28, -0.25, -0.48);
                this.gunGroup.position.copy(this.gunBasePos);

                const walnutMat = new THREE.MeshStandardMaterial({ color: 0x5c2c16, roughness: 0.55 });
                const bluedSteelMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.85, roughness: 0.25 });
                const brassMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.85, roughness: 0.2 });
                const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.15 });

                // Wooden Stock
                const stock = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.11, 0.36), walnutMat);
                stock.position.set(0, -0.03, 0.18);
                stock.rotation.x = 0.12;
                this.gunGroup.add(stock);

                // Forend Wood Grip
                const forend = new THREE.Mesh(new THREE.BoxGeometry(0.058, 0.055, 0.34), walnutMat);
                forend.position.set(0, -0.015, -0.22);
                this.gunGroup.add(forend);

                // Brass Receiver
                const receiver = new THREE.Mesh(new THREE.BoxGeometry(0.062, 0.075, 0.22), brassMat);
                receiver.position.set(0, 0.01, -0.02);
                this.gunGroup.add(receiver);

                // Steel Bolt Handle
                const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.055, 8), chromeMat);
                bolt.rotation.z = Math.PI / 2;
                bolt.position.set(0.04, 0.025, 0.02);
                this.gunGroup.add(bolt);

                // Long Octagonal Rifle Barrel
                const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.02, 0.68, 8), bluedSteelMat);
                barrel.rotation.x = Math.PI / 2;
                barrel.position.set(0, 0.025, -0.44);
                this.gunGroup.add(barrel);

                // Magazine Tube under Barrel
                const magTube = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.56, 8), bluedSteelMat);
                magTube.rotation.x = Math.PI / 2;
                magTube.position.set(0, -0.002, -0.38);
                this.gunGroup.add(magTube);

                // Rear Iron Sight
                const rearSight = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.022, 0.02), bluedSteelMat);
                rearSight.position.set(0, 0.052, -0.14);
                this.gunGroup.add(rearSight);

                // Front Brass Bead Sight
                const frontSight = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.022, 0.015), brassMat);
                frontSight.position.set(0, 0.048, -0.75);
                this.gunGroup.add(frontSight);

                // 3D Muzzle Flash Starburst + Dynamic PointLight
                const flashGeo = new THREE.ConeGeometry(0.08, 0.24, 6);
                const flashMat = new THREE.MeshBasicMaterial({
                    color: 0xfef08a,
                    transparent: true,
                    opacity: 0
                });
                this.muzzleFlashMesh = new THREE.Mesh(flashGeo, flashMat);
                this.muzzleFlashMesh.rotation.x = -Math.PI / 2;
                this.muzzleFlashMesh.position.set(0, 0.025, -0.88);
                this.gunGroup.add(this.muzzleFlashMesh);

                this.muzzleLight = new THREE.PointLight(0xffaa00, 0, 6);
                this.muzzleLight.position.set(0, 0.05, -0.85);
                this.gunGroup.add(this.muzzleLight);

                this.camera.add(this.gunGroup);
            }

            /**
             * Spawn 3D Physical Shooting Targets Across Multiple Distances & Lanes
             */
            spawnAllTargets() {
                // Remove existing targets cleanly
                this.targets.forEach(t => this.scene.remove(t.root));
                this.targets = [];
                this.targetHitMeshes = [];

                const bullseyeTex = this.createBullseyeTexture();
                const faceMat = new THREE.MeshStandardMaterial({ map: bullseyeTex, roughness: 0.45 });
                const woodBackMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.8 });
                const metalPostMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7, roughness: 0.35 });

                // 6 Targets distributed across 3 depth rows (Near, Mid, Far)
                const layout = [
                    { x: -3.2, z: -6.5, scale: 0.95, moveAmp: 0.0, speed: 0 },
                    { x:  3.2, z: -6.5, scale: 0.95, moveAmp: 0.0, speed: 0 },
                    { x: -4.4, z: -14.0, scale: 1.15, moveAmp: 1.4, speed: 1.1 },
                    { x:  0.0, z: -14.0, scale: 1.15, moveAmp: 1.6, speed: -1.3 },
                    { x:  4.4, z: -14.0, scale: 1.15, moveAmp: 1.4, speed: 1.1 },
                    { x: -2.5, z: -22.5, scale: 1.35, moveAmp: 2.4, speed: 1.5 },
                    { x:  2.5, z: -22.5, scale: 1.35, moveAmp: 2.4, speed: -1.5 }
                ];

                layout.forEach((cfg, idx) => {
                    const root = new THREE.Group();
                    root.position.set(cfg.x, 0, cfg.z);

                    // Heavy steel base plate on ground
                    const basePlate = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.08, 0.9), metalPostMat);
                    basePlate.position.y = 0.08;
                    basePlate.receiveShadow = true;
                    root.add(basePlate);

                    // Pivot group at base so target flips backward when shot!
                    const pivot = new THREE.Group();
                    pivot.position.y = 0.12;
                    root.add(pivot);

                    // Vertical steel post
                    const postHeight = 1.45 * cfg.scale;
                    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, postHeight, 10), metalPostMat);
                    post.position.y = postHeight / 2;
                    post.castShadow = true;
                    pivot.add(post);

                    // Circular Bullseye Target Disc
                    const radius = 0.68 * cfg.scale;
                    const discGeo = new THREE.CylinderGeometry(radius, radius, 0.08, 32);
                    // Rotate cylinder so flat circular faces point along Z axis
                    discGeo.rotateX(Math.PI / 2);
                    const disc = new THREE.Mesh(discGeo, [woodBackMat, faceMat, woodBackMat]);
                    disc.position.y = postHeight + radius * 0.72;
                    disc.castShadow = true;
                    disc.receiveShadow = true;
                    pivot.add(disc);

                    const targetObj = {
                        id: idx,
                        root,
                        pivot,
                        disc,
                        baseX: cfg.x,
                        moveAmp: cfg.moveAmp * (1 + Math.min(this.streak * 0.12, 0.8)),
                        speed: cfg.speed * (1 + Math.min(this.streak * 0.08, 0.7)),
                        phase: idx * 1.3,
                        isKnockedDown: false,
                        flipAngle: 0, // 0 = upright, Math.PI/2 = knocked flat back
                        popDelay: idx * 0.06
                    };

                    // Start slightly tilted down so it springs upright cleanly
                    targetObj.flipAngle = Math.PI * 0.48;
                    pivot.rotation.x = -targetObj.flipAngle;

                    disc.userData.targetRef = targetObj;
                    post.userData.targetRef = targetObj;

                    this.scene.add(root);
                    this.targets.push(targetObj);
                    this.targetHitMeshes.push(disc, post);
                });

                this.sound.playTargetPopUp();
            }

            /**
             * Input & Camera Controls (Pointer Lock + Seamless Direct Cursor Aiming)
             */
            bindEvents() {
                window.addEventListener('resize', () => {
                    this.camera.aspect = window.innerWidth / window.innerHeight;
                    this.camera.updateProjectionMatrix();
                    this.renderer.setSize(window.innerWidth, window.innerHeight);
                });

                // Pointer lock state listener
                document.addEventListener('pointerlockchange', () => {
                    this.isPointerLocked = document.pointerLockElement === this.renderer.domElement;
                    const promptEl = document.getElementById('hud-prompt');
                    if (this.isPointerLocked) {
                        promptEl.textContent = 'Move mouse to aim • Click to fire';
                    } else if (!this.isQuestionOpen) {
                        promptEl.textContent = 'Aim & click to shoot a 3D target';
                    }
                });

                // Mouse Movement: supports BOTH Pointer Lock delta AND smooth hover aiming
                window.addEventListener('mousemove', (e) => {
                    if (this.isQuestionOpen || this.isCustomOpen) return;

                    if (this.isPointerLocked) {
                        const sensitivity = 0.0022;
                        this.targetYaw -= e.movementX * sensitivity;
                        this.targetPitch -= e.movementY * sensitivity;
                    } else {
                        // Direct cursor aiming across the gallery so first click is dead-on accurate!
                        const normX = (e.clientX / window.innerWidth) * 2 - 1;
                        const normY = (e.clientY / window.innerHeight) * 2 - 1;
                        this.targetYaw = -normX * 0.58;
                        this.targetPitch = -normY * 0.34 - 0.02;
                    }

                    // Clamp camera look angles to the shooting range
                    this.targetYaw = Math.max(-0.72, Math.min(0.72, this.targetYaw));
                    this.targetPitch = Math.max(-0.42, Math.min(0.35, this.targetPitch));
                });

                // Touch aiming & firing for mobile/tablet
                this.renderer.domElement.addEventListener('touchstart', (e) => {
                    if (this.isQuestionOpen || this.isCustomOpen || e.touches.length === 0) return;
                    e.preventDefault();
                    const touch = e.touches[0];
                    const normX = (touch.clientX / window.innerWidth) * 2 - 1;
                    const normY = (touch.clientY / window.innerHeight) * 2 - 1;
                    this.targetYaw = Math.max(-0.72, Math.min(0.72, -normX * 0.58));
                    this.targetPitch = Math.max(-0.42, Math.min(0.35, -normY * 0.34 - 0.02));
                    this.yaw = this.targetYaw;
                    this.pitch = this.targetPitch;
                    this.camera.rotation.y = this.yaw;
                    this.camera.rotation.x = this.pitch;
                    this.fireWeapon();
                }, { passive: false });

                // Mouse Click on 3D Canvas -> Fire Weapon (and request pointer lock if supported)
                this.renderer.domElement.addEventListener('mousedown', (e) => {
                    if (e.button !== 0 || this.isQuestionOpen || this.isCustomOpen) return;

                    // Snap aim immediately to cursor position if not yet pointer-locked
                    if (!this.isPointerLocked) {
                        const normX = (e.clientX / window.innerWidth) * 2 - 1;
                        const normY = (e.clientY / window.innerHeight) * 2 - 1;
                        this.targetYaw = Math.max(-0.72, Math.min(0.72, -normX * 0.58));
                        this.targetPitch = Math.max(-0.42, Math.min(0.35, -normY * 0.34 - 0.02));
                        this.yaw = this.targetYaw;
                        this.pitch = this.targetPitch;
                        this.camera.rotation.y = this.yaw;
                        this.camera.rotation.x = this.pitch;

                        if (this.renderer.domElement.requestPointerLock) {
                            try {
                                this.renderer.domElement.requestPointerLock();
                            } catch (_) {}
                        }
                    }

                    this.fireWeapon();
                });

                // Keyboard Shortcuts (Esc to close editor, 1-4 / A-D to answer active History Question)
                window.addEventListener('keydown', (e) => {
                    if (e.key === 'Escape' && this.isCustomOpen) {
                        this.closeCustomEditor(true);
                        return;
                    }
                    if (!this.isQuestionOpen || !this.activeQuestion) return;
                    const keyMap = { '1': 0, '2': 1, '3': 2, '4': 3, 'a': 0, 'b': 1, 'c': 2, 'd': 3 };
                    const idx = keyMap[e.key.toLowerCase()];
                    if (idx !== undefined && idx < this.activeQuestion.choices.length) {
                        const buttons = document.querySelectorAll('#q-options button');
                        if (buttons[idx] && !buttons[idx].disabled) {
                            buttons[idx].click();
                        }
                    }
                });

                // Sound Toggle
                document.getElementById('btn-sound-toggle').addEventListener('click', (e) => {
                    const enabled = this.sound.toggle();
                    e.currentTarget.textContent = enabled ? '🔊' : '🔇';
                });

                // Custom Q&A Modal Open / Close
                document.getElementById('btn-custom-toggle').addEventListener('click', () => {
                    this.openCustomEditor();
                });
                document.getElementById('btn-custom-close').addEventListener('click', () => {
                    this.closeCustomEditor(true);
                });

                // Pool Mode Selector (Built-in / Custom Q&A / Both Mixed)
                document.querySelectorAll('.pool-mode-btn').forEach((btn) => {
                    btn.addEventListener('click', () => {
                        const mode = btn.dataset.poolMode;
                        if (mode === 'custom' && this.customQuestions.length === 0) {
                            this.setCustomStatus('Add at least 1 custom question first, or switch to Both Mixed.', true);
                        } else {
                            this.setCustomStatus(`Question source set to: ${btn.textContent.trim()}`);
                        }
                        this.poolMode = mode;
                        this.saveToLocalStorage();
                        this.syncCustomEditorUI();
                        this.updateHUD();
                    });
                });

                // One-Line Quick Add Bar
                const quickInput = document.getElementById('quick-add-input');
                const handleQuickAdd = () => {
                    const val = quickInput.value.trim();
                    if (!val) {
                        this.setCustomStatus('Type a line using "|" separators first.', true);
                        return;
                    }
                    const parsed = this.parseQuickAddLine(val);
                    if (parsed.error) {
                        this.setCustomStatus(parsed.error, true);
                        return;
                    }
                    this.customQuestions.unshift(parsed.item);
                    if (this.poolMode === 'builtin') {
                        this.poolMode = 'custom';
                    }
                    quickInput.value = '';
                    this.saveToLocalStorage();
                    this.syncCustomEditorUI();
                    this.updateHUD();
                    this.setCustomStatus('Added custom question! Ready in Custom Q&A.');
                };

                document.getElementById('btn-quick-add').addEventListener('click', handleQuickAdd);
                quickInput.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter') {
                        e.preventDefault();
                        handleQuickAdd();
                    }
                });

                // Sub-tabs: Visual Card Form vs Bulk Paste Text
                const tabVisual = document.getElementById('tab-visual-form');
                const tabBulk = document.getElementById('tab-bulk-paste');
                const panelVisual = document.getElementById('panel-visual-form');
                const panelBulk = document.getElementById('panel-bulk-paste');

                tabVisual.addEventListener('click', () => {
                    panelVisual.classList.remove('hidden');
                    panelBulk.classList.add('hidden');
                    tabVisual.className = 'px-4 py-2 rounded-xl text-sm font-extrabold bg-white/20 text-amber-300 border border-amber-400/40 cursor-pointer';
                    tabBulk.className = 'px-4 py-2 rounded-xl text-sm font-bold bg-white/5 hover:bg-white/15 text-white/75 border border-white/10 cursor-pointer';
                });

                tabBulk.addEventListener('click', () => {
                    panelBulk.classList.remove('hidden');
                    panelVisual.classList.add('hidden');
                    tabBulk.className = 'px-4 py-2 rounded-xl text-sm font-extrabold bg-white/20 text-amber-300 border border-amber-400/40 cursor-pointer';
                    tabVisual.className = 'px-4 py-2 rounded-xl text-sm font-bold bg-white/5 hover:bg-white/15 text-white/75 border border-white/10 cursor-pointer';
                });

                tabBulk.addEventListener('click', () => {
                    panelBulk.classList.remove('hidden');
                    panelVisual.classList.add('hidden');
                    tabBulk.className = 'px-3.5 py-1.5 rounded-xl text-xs font-extrabold bg-white/20 text-amber-300 border border-amber-400/40 cursor-pointer';
                    tabVisual.className = 'px-3.5 py-1.5 rounded-xl text-xs font-bold bg-white/5 hover:bg-white/15 text-white/75 border border-white/10 cursor-pointer';
                });

                // Visual Card Form Save / Update / Cancel
                document.getElementById('btn-save-card').addEventListener('click', () => {
                    const qText = document.getElementById('form-question').value.trim();
                    const opts = [0, 1, 2, 3].map(i => document.getElementById(`form-opt-${i}`).value.trim());
                    const checkedRadio = document.querySelector('input[name="correct-choice"]:checked');
                    const correctIdx = checkedRadio ? parseInt(checkedRadio.value, 10) : 0;

                    if (!qText) {
                        this.setCustomStatus('Please enter a question prompt.', true);
                        return;
                    }
                    if (opts.some(o => !o)) {
                        this.setCustomStatus('Please fill in all 4 answer choices (A–D).', true);
                        return;
                    }

                    const cardData = {
                        category: 'Custom Q&A',
                        question: qText,
                        options: opts,
                        correct: correctIdx
                    };

                    if (this.editingIndex !== null) {
                        this.customQuestions[this.editingIndex] = cardData;
                        this.setCustomStatus(`Updated Card #${this.editingIndex + 1}!`);
                        this.resetVisualForm();
                    } else {
                        this.customQuestions.unshift(cardData);
                        if (this.poolMode === 'builtin') {
                            this.poolMode = 'custom';
                        }
                        this.resetVisualForm();
                        this.setCustomStatus('Question card added to Custom Q&A!');
                    }

                    this.saveToLocalStorage();
                    this.syncCustomEditorUI();
                    this.updateHUD();
                });

                document.getElementById('btn-cancel-edit').addEventListener('click', () => {
                    this.resetVisualForm();
                    this.setCustomStatus('Edit canceled.');
                });

                document.getElementById('btn-clear-custom').addEventListener('click', () => {
                    this.customQuestions = [];
                    this.resetVisualForm();
                    if (this.poolMode === 'custom') {
                        this.poolMode = 'builtin';
                    }
                    this.saveToLocalStorage();
                    this.syncCustomEditorUI();
                    this.updateHUD();
                    this.setCustomStatus('Cleared all custom questions.');
                });

                // Bulk Paste Import & Sample Helper
                document.getElementById('btn-insert-sample').addEventListener('click', () => {
                    document.getElementById('bulk-paste-textarea').value =
                        'Q: Who led the Bạch Đằng victory in 938? | A) Ngô Quyền | B) Lý Thường Kiệt | C) Trần Hưng Đạo | D) Quang Trung | Ans: A\n' +
                        'Who founded the Later Lê Dynasty? -> Lê Lợi, Nguyễn Huệ, Hồ Quý Ly, Gia Long';
                });

                document.getElementById('btn-import-bulk').addEventListener('click', () => {
                    const rawText = document.getElementById('bulk-paste-textarea').value;
                    const { items, errors } = this.parseBulkLines(rawText);
                    if (items.length > 0) {
                        this.customQuestions.unshift(...items);
                        if (this.poolMode === 'builtin') {
                            this.poolMode = 'custom';
                        }
                        this.saveToLocalStorage();
                        this.syncCustomEditorUI();
                        this.updateHUD();
                    }
                    if (errors.length > 0) {
                        this.setCustomStatus(`Imported ${items.length} card(s). ${errors[0]}`, true);
                    } else {
                        document.getElementById('bulk-paste-textarea').value = '';
                        this.setCustomStatus(`Imported ${items.length} question(s) into Custom Q&A!`);
                    }
                });

                // Footer Reset & Save/Play Buttons
                document.getElementById('btn-reset-builtin').addEventListener('click', () => {
                    this.poolMode = 'builtin';
                    this.saveToLocalStorage();
                    this.syncCustomEditorUI();
                    this.updateHUD();
                    this.setCustomStatus('Switched to Built-in History deck!');
                });

                document.getElementById('btn-save-and-play').addEventListener('click', () => {
                    this.closeCustomEditor(true);
                });
            }

            /**
             * Initialize Three.js Scene, PerspectiveCamera, WebGLRenderer & Lighting
             */
            initThree() {
                this.scene = new THREE.Scene();
                this.scene.background = new THREE.Color(0x0f172a);
                this.scene.fog = new THREE.FogExp2(0x0f172a, 0.022);

                this.camera = new THREE.PerspectiveCamera(
                    68,
                    window.innerWidth / window.innerHeight,
                    0.05,
                    120
                );
                this.camera.rotation.order = 'YXZ';
                this.camera.position.set(0, 1.65, 2.2);
                this.scene.add(this.camera);

                this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
                this.renderer.setSize(window.innerWidth, window.innerHeight);
                this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
                this.renderer.shadowMap.enabled = true;
                this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
                this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
                this.renderer.toneMappingExposure = 1.1;

                this.container.innerHTML = '';
                this.container.appendChild(this.renderer.domElement);

                // Warm Gallery Lighting
                const ambient = new THREE.AmbientLight(0x94a3b8, 0.75);
                this.scene.add(ambient);

                const hemiLight = new THREE.HemisphereLight(0xfef3c7, 0x1e293b, 0.85);
                hemiLight.position.set(0, 12, 0);
                this.scene.add(hemiLight);

                const dirLight = new THREE.DirectionalLight(0xfffbeb, 1.5);
                dirLight.position.set(6, 11, 4);
                dirLight.castShadow = true;
                dirLight.shadow.mapSize.width = 1024;
                dirLight.shadow.mapSize.height = 1024;
                dirLight.shadow.camera.near = 1;
                dirLight.shadow.camera.far = 45;
                const d = 16;
                dirLight.shadow.camera.left = -d;
                dirLight.shadow.camera.right = d;
                dirLight.shadow.camera.top = d;
                dirLight.shadow.camera.bottom = -d;
                this.scene.add(dirLight);

                // Overhead lane spotlights
                [-4.5, 0, 4.5].forEach((xPos) => {
                    const spot = new THREE.PointLight(0xfbbf24, 1.2, 18);
                    spot.position.set(xPos, 4.2, -12);
                    this.scene.add(spot);
                });
            }

            /**
             * Generate High-Contrast Bullseye Texture on Canvas
             */
            createBullseyeTexture() {
                const canvas = document.createElement('canvas');
                canvas.width = 512;
                canvas.height = 512;
                const ctx = canvas.getContext('2d');
                const cx = 256;
                const cy = 256;

                const rings = [
                    { r: 248, color: '#f8fafc' },
                    { r: 200, color: '#0f172a' },
                    { r: 152, color: '#38bdf8' },
                    { r: 102, color: '#ef4444' },
                    { r: 50,  color: '#facc15' }
                ];

                rings.forEach((ring) => {
                    ctx.beginPath();
                    ctx.arc(cx, cy, ring.r, 0, Math.PI * 2);
                    ctx.fillStyle = ring.color;
                    ctx.fill();
                    ctx.lineWidth = 3;
                    ctx.strokeStyle = 'rgba(15, 23, 42, 0.35)';
                    ctx.stroke();
                });

                ctx.beginPath();
                ctx.arc(cx, cy, 12, 0, Math.PI * 2);
                ctx.fillStyle = '#0f172a';
                ctx.fill();

                const tex = new THREE.CanvasTexture(canvas);
                tex.colorSpace = THREE.SRGBColorSpace;
                return tex;
            }

            /**
             * Build 3D Shooting Range Hall, Shooting Booth Counter, Lanes & Distance Markers
             */
            buildEnvironment() {
                const floorMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.7, metalness: 0.15 });
                const woodFloorMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.65 });
                const wallMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85 });
                const railMat = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.5 });

                // Main Range Floor
                const floor = new THREE.Mesh(new THREE.PlaneGeometry(24, 38), floorMat);
                floor.rotation.x = -Math.PI / 2;
                floor.position.set(0, 0, -12);
                floor.receiveShadow = true;
                this.scene.add(floor);

                // Shooting Booth Wooden Counter in front of player
                const counter = new THREE.Mesh(new THREE.BoxGeometry(8.5, 1.15, 0.9), woodFloorMat);
                counter.position.set(0, 0.575, 1.15);
                counter.castShadow = true;
                counter.receiveShadow = true;
                this.scene.add(counter);

                // Left & Right Range Walls
                const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.5, 7, 36), wallMat);
                leftWall.position.set(-8.5, 3.5, -11);
                leftWall.receiveShadow = true;
                this.scene.add(leftWall);

                const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.5, 7, 36), wallMat);
                rightWall.position.set(8.5, 3.5, -11);
                rightWall.receiveShadow = true;
                this.scene.add(rightWall);

                // Backstop Wall at far end of range
                const backWall = new THREE.Mesh(new THREE.BoxGeometry(18, 7, 0.6), wallMat);
                backWall.position.set(0, 3.5, -28.5);
                backWall.receiveShadow = true;
                this.scene.add(backWall);

                // Ceiling Beams
                for (let z = 0; z >= -26; z -= 6.5) {
                    const beam = new THREE.Mesh(new THREE.BoxGeometry(17.5, 0.45, 0.5), wallMat);
                    beam.position.set(0, 6.2, z);
                    this.scene.add(beam);
                }

                // Lane Divider Stripes & Distance Posts
                [-3.2, 0, 3.2].forEach((x) => {
                    const stripe = new THREE.Mesh(
                        new THREE.BoxGeometry(0.12, 0.02, 26),
                        new THREE.MeshBasicMaterial({ color: 0xfbbf24 })
                    );
                    stripe.position.set(x, 0.01, -13);
                    this.scene.add(stripe);
                });

                [-6.5, -14.0, -22.5].forEach((z) => {
                    [-7.6, 7.6].forEach((x) => {
                        const markerPost = new THREE.Mesh(new THREE.BoxGeometry(0.25, 2.2, 0.25), railMat);
                        markerPost.position.set(x, 1.1, z);
                        markerPost.castShadow = true;
                        this.scene.add(markerPost);
                    });
                });
            }

            /**
             * Format a Raw Question Object for Display (preserves A/B/C/D order for Custom Q&A)
             */
            formatQuestionForDisplay(raw) {
                const choices = raw.options.map((text, i) => ({
                    text,
                    isCorrect: i === raw.correct
                }));

                // Keep exact option order for Custom Q&A so A/B/C/D matches what the user set
                if (raw.category !== 'Custom Q&A') {
                    for (let i = choices.length - 1; i > 0; i--) {
                        const j = Math.floor(Math.random() * (i + 1));
                        [choices[i], choices[j]] = [choices[j], choices[i]];
                    }
                }

                return {
                    category: raw.category || 'History Challenge',
                    question: raw.question,
                    choices
                };
            }

            /**
             * Fire 3D Rifle, Eject Brass Shell, Raycast Targets & Trigger Question
             */
            fireWeapon() {
                this.sound.playGunshot();

                // Rifle recoil & muzzle flash
                this.recoilZ = 0.14;
                this.recoilPitch = 0.085;
                this.muzzleFlashTime = 0.065;

                // Reticle kick animation
                const reticle = document.getElementById('crosshair');
                reticle.classList.add('recoil');
                setTimeout(() => reticle.classList.remove('recoil'), 90);

                // Eject 3D spinning brass casing from receiver
                this.spawnShellCasing();

                // Update camera matrix & raycast from center screen
                this.camera.updateMatrixWorld();
                this.raycaster.setFromCamera(this.centerNDC, this.camera);

                const intersects = this.raycaster.intersectObjects(this.targetHitMeshes, false);
                if (intersects.length > 0) {
                    const hit = intersects[0];
                    const targetObj = hit.object.userData.targetRef;

                    // Spawn sparks at exact 3D impact point
                    this.spawnImpactParticles(hit.point, 0xfbbf24, 18);

                    if (targetObj && !targetObj.isKnockedDown) {
                        targetObj.isKnockedDown = true;
                        this.targetsHit++;
                        this.updateHUD();
                        this.sound.playTargetClang();

                        // Extra celebratory burst
                        this.spawnImpactParticles(hit.point, 0xef4444, 14);

                        // Pop up the Liquid Glass History Question Card after brief impact moment
                        setTimeout(() => {
                            this.openHistoryQuestion();
                        }, 280);
                    }
                } else {
                    // Raycast against environment for dust puff
                    const envHits = this.raycaster.intersectObjects(this.scene.children, true);
                    if (envHits.length > 0) {
                        this.spawnImpactParticles(envHits[0].point, 0xd6d3d1, 8);
                    }
                }
            }

            spawnShellCasing() {
                const shellGeo = new THREE.CylinderGeometry(0.007, 0.007, 0.036, 8);
                const shellMat = new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.9, roughness: 0.2 });
                const shell = new THREE.Mesh(shellGeo, shellMat);

                // World position near rifle ejection port
                const worldPos = new THREE.Vector3(0.05, 0.04, -0.02);
                this.gunGroup.localToWorld(worldPos);
                shell.position.copy(worldPos);

                // Eject right and upward
                const rightVec = new THREE.Vector3(1, 0, 0).applyQuaternion(this.camera.quaternion);
                const vel = rightVec.multiplyScalar(1.6 + Math.random() * 0.6);
                vel.y = 1.9 + Math.random() * 0.5;

                this.scene.add(shell);
                this.shellCasings.push({
                    mesh: shell,
                    vel,
                    rotVel: new THREE.Vector3(Math.random() * 18, Math.random() * 18, Math.random() * 18),
                    life: 1.2,
                    clinked: false
                });
            }

            spawnImpactParticles(origin, hexColor, count) {
                const geo = new THREE.BoxGeometry(0.045, 0.045, 0.045);
                const mat = new THREE.MeshBasicMaterial({ color: hexColor });
                for (let i = 0; i < count; i++) {
                    const mesh = new THREE.Mesh(geo, mat);
                    mesh.position.copy(origin);
                    const vel = new THREE.Vector3(
                        (Math.random() - 0.5) * 5.5,
                        Math.random() * 4.5 + 1.0,
                        (Math.random() - 0.5) * 5.5
                    );
                    this.scene.add(mesh);
                    this.particles.push({ mesh, vel, life: 0.55 + Math.random() * 0.25 });
                }
            }

            /**
             * Pop up Liquid Glass History Question Card
             */
            getNextQuestion() {
                if (this.usedIndices.size >= this.questionPool.length) {
                    this.usedIndices.clear();
                }
                let idx;
                do {
                    idx = Math.floor(Math.random() * this.questionPool.length);
                } while (this.usedIndices.has(idx) && this.usedIndices.size < this.questionPool.length);

                this.usedIndices.add(idx);
                return this.formatQuestionForDisplay(this.questionPool[idx]);
            }

            openHistoryQuestion(forcedQuestion = null) {
                this.isQuestionOpen = true;
                if (document.pointerLockElement) {
                    document.exitPointerLock();
                }

                this.activeQuestion = forcedQuestion ? this.formatQuestionForDisplay(forcedQuestion) : this.getNextQuestion();
                const overlay = document.getElementById('question-overlay');
                const card = document.getElementById('question-card');
                const optionsEl = document.getElementById('q-options');
                const feedbackEl = document.getElementById('q-feedback');

                document.getElementById('q-category').textContent = this.activeQuestion.category;
                document.getElementById('q-text').textContent = this.activeQuestion.question;
                feedbackEl.textContent = '';
                optionsEl.innerHTML = '';

                card.classList.remove('animate-shake');
                overlay.classList.remove('hidden');

                const labels = ['A', 'B', 'C', 'D'];
                this.activeQuestion.choices.forEach((choice, idx) => {
                    const btn = document.createElement('button');
                    btn.className = 'liquid-glass-light w-full text-left px-5 py-4 sm:py-5 rounded-2xl flex items-center gap-4 cursor-pointer group';
                    btn.innerHTML = `
                        <span class="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-amber-400/20 border border-amber-400/40 text-amber-300 font-extrabold text-lg sm:text-xl flex items-center justify-center shrink-0 group-hover:bg-amber-400 group-hover:text-slate-950 transition">
                            ${labels[idx]}
                        </span>
                        <span class="font-bold text-lg sm:text-xl md:text-2xl text-white leading-snug">${choice.text}</span>
                    `;
                    btn.addEventListener('click', () => this.handleAnswerSelection(idx, btn));
                    optionsEl.appendChild(btn);
                });
            }

            handleAnswerSelection(selectedIndex, clickedBtn) {
                const buttons = document.querySelectorAll('#q-options button');
                buttons.forEach(b => b.disabled = true);

                const chosen = this.activeQuestion.choices[selectedIndex];
                const feedbackEl = document.getElementById('q-feedback');
                const card = document.getElementById('question-card');

                if (chosen.isCorrect) {
                    // Correct Answer!
                    this.sound.playCorrect();
                    this.streak++;
                    const bonus = 100 + (this.streak - 1) * 25;
                    this.score += bonus;
                    this.updateHUD();

                    clickedBtn.style.background = 'rgba(16, 185, 129, 0.35)';
                    clickedBtn.style.borderColor = '#34d399';
                    feedbackEl.className = 'mt-5 text-center text-lg sm:text-xl font-extrabold text-emerald-300';
                    feedbackEl.textContent = `Correct! +${bonus} pts (Streak: ${this.streak}x)`;

                    setTimeout(() => {
                        this.closeHistoryQuestion(true);
                    }, 950);
                } else {
                    // Wrong Answer!
                    this.sound.playWrong();
                    this.streak = 0;
                    this.updateHUD();

                    card.classList.add('animate-shake');
                    clickedBtn.style.background = 'rgba(239, 68, 68, 0.35)';
                    clickedBtn.style.borderColor = '#f87171';

                    // Highlight the correct option
                    this.activeQuestion.choices.forEach((c, idx) => {
                        if (c.isCorrect && buttons[idx]) {
                            buttons[idx].style.background = 'rgba(16, 185, 129, 0.3)';
                            buttons[idx].style.borderColor = '#34d399';
                        }
                    });

                    feedbackEl.className = 'mt-5 text-center text-lg sm:text-xl font-bold text-rose-300';
                    feedbackEl.textContent = 'Not quite! Streak reset — shoot another target!';

                    setTimeout(() => {
                        this.closeHistoryQuestion(false);
                    }, 1500);
                }
            }

            closeHistoryQuestion(wasCorrect) {
                document.getElementById('question-overlay').classList.add('hidden');
                this.isQuestionOpen = false;

                // If all targets are knocked down or player answered correctly, refresh targets
                const remaining = this.targets.filter(t => !t.isKnockedDown).length;
                if (wasCorrect || remaining === 0) {
                    this.spawnAllTargets();
                }
            }

            updateHUD() {
                document.getElementById('hud-score').textContent = this.score.toLocaleString();
                document.getElementById('hud-streak').textContent = `${this.streak}x`;
                document.getElementById('hud-hits').textContent = this.targetsHit;

                const badge = document.getElementById('hud-pool-badge');
                if (badge) {
                    const labels = {
                        builtin: 'Built-in',
                        custom: `Custom (${this.customQuestions.length})`,
                        both: `Mixed (${this.questionPool.length})`
                    };
                    badge.textContent = labels[this.poolMode] || 'Built-in';
                }
            }

            /**
             * Main 60fps Animation Loop
             */
            animate() {
                requestAnimationFrame(() => this.animate());
                const dt = Math.min(this.clock.getDelta(), 0.05);

                // Smooth camera look interpolation
                this.yaw += (this.targetYaw - this.yaw) * Math.min(1, dt * 18);
                this.pitch += (this.targetPitch - this.pitch) * Math.min(1, dt * 18);
                this.camera.rotation.y = this.yaw;
                this.camera.rotation.x = this.pitch;

                // Subtle reticle highlight when aiming over an active 3D target
                if (!this.isQuestionOpen && !this.isCustomOpen) {
                    this.raycaster.setFromCamera(this.centerNDC, this.camera);
                    const hits = this.raycaster.intersectObjects(this.targetHitMeshes, false);
                    const reticle = document.getElementById('crosshair');
                    if (hits.length > 0 && hits[0].object.userData.targetRef && !hits[0].object.userData.targetRef.isKnockedDown) {
                        reticle.classList.add('on-target');
                    } else {
                        reticle.classList.remove('on-target');
                    }
                }

                // Animate First-Person Rifle Sway & Recoil Recovery
                this.swayTime += dt * 2.2;
                this.recoilZ = Math.max(0, this.recoilZ - dt * 0.85);
                this.recoilPitch = Math.max(0, this.recoilPitch - dt * 0.55);

                const idleSwayX = Math.cos(this.swayTime) * 0.004;
                const idleSwayY = Math.abs(Math.sin(this.swayTime)) * 0.004;

                this.gunGroup.position.set(
                    this.gunBasePos.x + idleSwayX,
                    this.gunBasePos.y - idleSwayY + this.recoilZ * 0.18,
                    this.gunBasePos.z + this.recoilZ
                );
                this.gunGroup.rotation.x = this.recoilPitch;

                // Muzzle flash fade
                if (this.muzzleFlashTime > 0) {
                    this.muzzleFlashTime = Math.max(0, this.muzzleFlashTime - dt);
                    const ratio = this.muzzleFlashTime / 0.065;
                    this.muzzleFlashMesh.material.opacity = ratio;
                    this.muzzleFlashMesh.rotation.z += dt * 35;
                    this.muzzleLight.intensity = ratio * 5;
                } else {
                    this.muzzleFlashMesh.material.opacity = 0;
                    this.muzzleLight.intensity = 0;
                }

                // Update 3D Targets (Lateral Track Motion & Spring Knockdown/Pop-up)
                this.targets.forEach(t => {
                    if (t.popDelay > 0) {
                        t.popDelay -= dt;
                        return;
                    }

                    // Lateral oscillation on shooting lanes
                    if (t.moveAmp > 0 && !t.isKnockedDown) {
                        t.phase += dt * t.speed;
                        t.root.position.x = t.baseX + Math.sin(t.phase) * t.moveAmp;
                    }

                    // Smooth rotational hinge (upright 0 vs knocked down PI/2)
                    const targetAngle = t.isKnockedDown ? Math.PI * 0.48 : 0;
                    t.flipAngle += (targetAngle - t.flipAngle) * Math.min(1, dt * 14);
                    t.pivot.rotation.x = -t.flipAngle;
                });

                // Update Ejected Brass Shell Casings
                for (let i = this.shellCasings.length - 1; i >= 0; i--) {
                    const s = this.shellCasings[i];
                    s.vel.y -= 9.8 * dt;
                    s.mesh.position.addScaledVector(s.vel, dt);
                    s.mesh.rotation.x += s.rotVel.x * dt;
                    s.mesh.rotation.y += s.rotVel.y * dt;
                    s.mesh.rotation.z += s.rotVel.z * dt;

                    // Bounce off counter height (y ~ 1.15)
                    if (s.mesh.position.y <= 1.15 && s.vel.y < 0) {
                        s.mesh.position.y = 1.15;
                        s.vel.y *= -0.45;
                        s.vel.x *= 0.6;
                        if (!s.clinked) {
                            s.clinked = true;
                            this.sound.playShellClink();
                        }
                    }

                    s.life -= dt;
                    if (s.life <= 0) {
                        this.scene.remove(s.mesh);
                        this.shellCasings.splice(i, 1);
                    }
                }

                // Update Impact Sparks
                for (let i = this.particles.length - 1; i >= 0; i--) {
                    const p = this.particles[i];
                    p.vel.y -= 11.5 * dt;
                    p.mesh.position.addScaledVector(p.vel, dt);
                    p.life -= dt;
                    p.mesh.scale.setScalar(Math.max(0.01, p.life * 1.5));
                    if (p.life <= 0) {
                        this.scene.remove(p.mesh);
                        this.particles.splice(i, 1);
                    }
                }

                this.renderer.render(this.scene, this.camera);
            }
        }

        // Start immediately on page load with zero menus
        window.addEventListener('DOMContentLoaded', () => {
            new HistoryShootingRange3D();
        });
