const rawQuestions = [
  { id: 'o1', text: 'Which of the following is a benign epithelial tumor?', options: ['Fibroma', 'Papilloma', 'Fibrosarcoma', 'Osteosarcoma'], correctAnswer: 'Papilloma', explanation: '' },
  { id: 'o2', text: 'Carcinomas typically spread by:', options: ['Blood', 'Lymphatics', 'Nerves', 'Direct only'], correctAnswer: 'Lymphatics', explanation: '' },
  { id: 'o3', text: 'Malignant ulcer is characterized by:', options: ['Smooth edges', 'Regular outline', 'Raised everted edges', 'Soft base'], correctAnswer: 'Raised everted edges', explanation: '' },
  { id: 'o4', text: 'Basal cell carcinoma is also called:', options: ['Farmer ulcer', 'Rodent ulcer', 'Venous ulcer', 'Tropical ulcer'], correctAnswer: 'Rodent ulcer', explanation: '' },
  { id: 'o5', text: 'Carcinomas usually occur in:', options: ['Young', 'Old', 'Neonates', 'Fetuses'], correctAnswer: 'Old', explanation: '' },
  { id: 'o6', text: 'Carcinoma in situ shows:', options: ['Invasion', 'No invasion', 'Metastasis', 'Necrosis'], correctAnswer: 'No invasion', explanation: '' },
  { id: 'o7', text: 'Fibrosarcoma shows:', options: ['Rosettes', 'Herringbone pattern', 'Whorls', 'Glands'], correctAnswer: 'Herringbone pattern', explanation: '' },
  { id: 'o8', text: 'Sarcomas spread mainly by:', options: ['Lymph', 'Blood', 'Nerves', 'CSF'], correctAnswer: 'Blood', explanation: '' },
  { id: 'o9', text: 'Masson trichrome stains:', options: ['Nuclei', 'Lipid', 'Connective tissue blue', 'Calcium'], correctAnswer: 'Connective tissue blue', explanation: '' },
  { id: 'o10', text: 'Leiomyoma marker:', options: ['CK', 'SMA', 'CD3', 'S100'], correctAnswer: 'SMA', explanation: '' },
  { id: 'o11', text: 'Sarcoid in horses is linked to:', options: ['EBV', 'HPV', 'Bovine papillomavirus', 'CMV'], correctAnswer: 'Bovine papillomavirus', explanation: '' },
  { id: 'o12', text: 'Hemangioma arises from:', options: ['Muscle', 'Vessels', 'Fat', 'Bone'], correctAnswer: 'Vessels', explanation: '' },
  { id: 'o13', text: 'Lipoma is tumor of:', options: ['Bone', 'Fat', 'Muscle', 'Nerve'], correctAnswer: 'Fat', explanation: '' },
  { id: 'o14', text: 'Adenocarcinoma arises from:', options: ['Muscle', 'Glandular epithelium', 'Bone', 'Blood'], correctAnswer: 'Glandular epithelium', explanation: '' },
  { id: 'o15', text: 'Sarcoma gross appearance:', options: ['Small', 'Cystic', 'Bulky fish flesh', 'Black'], correctAnswer: 'Bulky fish flesh', explanation: '' },
  { id: 'o16', text: 'Melanoma originates from:', options: ['Fibroblast', 'Melanocyte', 'Endothelium', 'Muscle'], correctAnswer: 'Melanocyte', explanation: '' },
  { id: 'o17', text: 'Cavernous hemangioma has:', options: ['Small vessels', 'Large spaces', 'Fat cells', 'Bone'], correctAnswer: 'Large spaces', explanation: '' },
  { id: 'o18', text: 'Fibroma is tumor of:', options: ['Epithelium', 'Fibrous tissue', 'Muscle', 'Fat'], correctAnswer: 'Fibrous tissue', explanation: '' },
  { id: 'o19', text: 'Leiomyoma occurs in:', options: ['Brain', 'Uterus', 'Skin only', 'Lung only'], correctAnswer: 'Uterus', explanation: '' },
  { id: 'o20', text: 'Sarcomas are:', options: ['Benign', 'Malignant mesenchymal', 'Epithelial', 'Viral'], correctAnswer: 'Malignant mesenchymal', explanation: '' },
  { id: 'o21', text: 'Carcinoma cells are arranged in:', options: ['Isolated', 'Sheets', 'Empty', 'Fluid'], correctAnswer: 'Sheets', explanation: '' },
  { id: 'o22', text: 'Osteosarcoma is tumor of:', options: ['Fat', 'Bone', 'Muscle', 'Vessel'], correctAnswer: 'Bone', explanation: '' },
  { id: 'o23', text: 'Liposarcoma shows:', options: ['Lipoblasts', 'Neurons', 'RBCs', 'Glands'], correctAnswer: 'Lipoblasts', explanation: '' },
  { id: 'o24', text: 'Angiosarcoma originates from:', options: ['Muscle', 'Endothelium', 'Fat', 'Bone'], correctAnswer: 'Endothelium', explanation: '' },
  { id: 'o25', text: 'Rhabdomyosarcoma shows:', options: ['Smooth muscle', 'Skeletal muscle', 'Fat', 'Bone'], correctAnswer: 'Skeletal muscle', explanation: '' },
  { id: 'o26', text: 'Epulis arises from:', options: ['Bone', 'Gingiva', 'Muscle', 'Nerve'], correctAnswer: 'Gingiva', explanation: '' },
  { id: 'o27', text: 'Carcinoma is:', options: ['Mesenchymal', 'Epithelial malignant', 'Benign', 'Viral'], correctAnswer: 'Epithelial malignant', explanation: '' },
  { id: 'o28', text: 'Hypersensitivity is defined as:', options: ['Normal immune response', 'Decreased immune response', 'Exaggerated or inappropriate immune response', 'Absence of immunity'], correctAnswer: 'Exaggerated or inappropriate immune response', explanation: '' },
  { id: 'o29', text: 'Type I hypersensitivity is mediated by:', options: ['IgG', 'IgM', 'IgE', 'IgA'], correctAnswer: 'IgE', explanation: '' },
  { id: 'o30', text: 'Type I hypersensitivity reaction occurs:', options: ['After days', 'Immediately within minutes', 'After weeks', 'After months'], correctAnswer: 'Immediately within minutes', explanation: '' },
  { id: 'o31', text: 'Main effector cells in Type I reaction:', options: ['Neutrophils', 'Macrophages', 'Mast cells', 'RBCs'], correctAnswer: 'Mast cells', explanation: '' },
  { id: 'o32', text: 'Example of Type I hypersensitivity:', options: ['Tuberculosis', 'Anaphylaxis', 'Glomerulonephritis', 'Contact dermatitis'], correctAnswer: 'Anaphylaxis', explanation: '' },
  { id: 'o33', text: 'Type I hypersensitivity commonly occurs at:', options: ['Bone', 'Epithelial surfaces', 'Brain', 'Liver'], correctAnswer: 'Epithelial surfaces', explanation: '' },
  { id: 'o34', text: 'Anaphylaxis leads to:', options: ['Hypertension', 'Bronchodilation', 'Shock', 'Decreased permeability'], correctAnswer: 'Shock', explanation: '' },
  { id: 'o35', text: 'Type II hypersensitivity is:', options: ['Immune complex', 'Cytotoxic', 'Delayed', 'Immediate'], correctAnswer: 'Cytotoxic', explanation: '' },
  { id: 'o36', text: 'Type II hypersensitivity antibodies are mainly:', options: ['IgE', 'IgA', 'IgG', 'IgD'], correctAnswer: 'IgG', explanation: '' },
  { id: 'o37', text: 'Complement-mediated cytotoxicity results in:', options: ['Cell growth', 'Cell lysis', 'Fibrosis', 'Mutation'], correctAnswer: 'Cell lysis', explanation: '' },
  { id: 'o38', text: 'Hemolytic disease of newborn is example of:', options: ['Type I', 'Type II', 'Type III', 'Type IV'], correctAnswer: 'Type II', explanation: '' },
  { id: 'o39', text: 'Type II reaction targets:', options: ['DNA', 'Cell surface antigens', 'Lipids', 'RNA'], correctAnswer: 'Cell surface antigens', explanation: '' },
  { id: 'o40', text: 'Type III hypersensitivity involves:', options: ['IgE', 'Immune complexes', 'T-cells', 'RBCs'], correctAnswer: 'Immune complexes', explanation: '' },
  { id: 'o41', text: 'Immune complexes deposit mainly in:', options: ['Skin only', 'Bone', 'Vessels, kidneys, joints', 'Brain'], correctAnswer: 'Vessels, kidneys, joints', explanation: '' },
  { id: 'o42', text: 'Type III hypersensitivity activates:', options: ['Hormones', 'Complement system', 'DNA replication', 'Platelets'], correctAnswer: 'Complement system', explanation: '' },
  { id: 'o43', text: 'Example of Type III reaction:', options: ['Asthma', 'Glomerulonephritis', 'Contact dermatitis', 'Tuberculin test'], correctAnswer: 'Glomerulonephritis', explanation: '' },
  { id: 'o44', text: 'Type IV hypersensitivity is mediated by:', options: ['Antibodies', 'Complement', 'T lymphocytes', 'RBCs'], correctAnswer: 'T lymphocytes', explanation: '' },
  { id: 'o45', text: 'Type IV is also called:', options: ['Immediate', 'Cytotoxic', 'Delayed', 'Humoral'], correctAnswer: 'Delayed', explanation: '' },
  { id: 'o46', text: 'Reaction time of Type IV:', options: ['Minutes', 'Hours', '48-72 hours', 'Seconds'], correctAnswer: '48-72 hours', explanation: '' },
  { id: 'o47', text: 'Example of Type IV hypersensitivity:', options: ['Anaphylaxis', 'Tuberculin test', 'Hemolysis', 'Shock'], correctAnswer: 'Tuberculin test', explanation: '' },
  { id: 'o48', text: 'Contact dermatitis is:', options: ['Type I', 'Type II', 'Type III', 'Type IV'], correctAnswer: 'Type IV', explanation: '' },
  { id: 'o49', text: 'Cytotoxic T cells involved in Type IV are:', options: ['CD4', 'CD8', 'B cells', 'NK only'], correctAnswer: 'CD8', explanation: '' },
  { id: 'o50', text: 'Granulomatous inflammation is seen in:', options: ['Type I', 'Type II', 'Type III', 'Type IV'], correctAnswer: 'Type IV', explanation: '' },
  { id: 'o51', text: 'Mast cell degranulation causes:', options: ['Vasoconstriction', 'Vasodilation', 'DNA damage', 'Apoptosis'], correctAnswer: 'Vasodilation', explanation: '' },
  { id: 'o52', text: 'Basophils are involved in:', options: ['Type II', 'Type III', 'Type I', 'Type IV'], correctAnswer: 'Type I', explanation: '' },
  { id: 'o53', text: 'Neoplasm means:', options: ['Inflammation', 'Normal growth', 'Autonomous abnormal growth', 'Infection'], correctAnswer: 'Autonomous abnormal growth', explanation: '' },
  { id: 'o54', text: 'Cancer refers to:', options: ['Benign growth', 'Malignant tumor', 'Infection', 'Allergy'], correctAnswer: 'Malignant tumor', explanation: '' },
  { id: 'o55', text: 'Benign tumors are:', options: ['Metastatic', 'Slow growing', 'Highly invasive', 'Fatal'], correctAnswer: 'Slow growing', explanation: '' },
  { id: 'o56', text: 'Malignant tumors are characterized by:', options: ['No invasion', 'No metastasis', 'Invasion and metastasis', 'Slow growth'], correctAnswer: 'Invasion and metastasis', explanation: '' },
  { id: 'o57', text: 'Epithelial malignant tumors are called:', options: ['Sarcoma', 'Carcinoma', 'Adenoma', 'Fibroma'], correctAnswer: 'Carcinoma', explanation: '' },
  { id: 'o58', text: 'Benign epithelial tumor suffix:', options: ['-sarcoma', '-carcinoma', '-oma', '-blastoma'], correctAnswer: '-oma', explanation: '' },
  { id: 'o59', text: 'Malignant connective tissue tumors:', options: ['Carcinoma', 'Sarcoma', 'Adenoma', 'Papilloma'], correctAnswer: 'Sarcoma', explanation: '' },
  { id: 'o60', text: 'Anaplasia means:', options: ['Increased differentiation', 'Loss of differentiation', 'Normal cells', 'Hyperplasia'], correctAnswer: 'Loss of differentiation', explanation: '' },
  { id: 'i1', text: 'Which cell is considered the first line of defense in inflammation?', options: ['Macrophages', 'Lymphocytes', 'Neutrophils', 'Plasma cells'], correctAnswer: 'Neutrophils', explanation: '' },
  { id: 'i2', text: 'The main function of neutrophils is:', options: ['Antibody production', 'Phagocytosis of bacteria and fungi', 'Hormone secretion', 'Collagen synthesis'], correctAnswer: 'Phagocytosis of bacteria and fungi', explanation: '' },
  { id: 'i3', text: 'Neutrophils typically survive in circulation for:', options: ['1-2 weeks', '24 hours', 'Several months', 'Lifelong'], correctAnswer: '24 hours', explanation: '' },
  { id: 'i4', text: 'Eosinophils are mainly involved in:', options: ['Viral infections', 'Bacterial infections', 'Parasitic infections and allergies', 'Tissue repair'], correctAnswer: 'Parasitic infections and allergies', explanation: '' },
  { id: 'i5', text: 'Basophils and mast cells are important in:', options: ['Phagocytosis', 'Immediate and delayed hypersensitivity', 'Oxygen transport', 'Collagen formation'], correctAnswer: 'Immediate and delayed hypersensitivity', explanation: 'Mainly Type I immediate' },
  { id: 'i6', text: 'Lymphocytes are commonly associated with:', options: ['Acute inflammation', 'Chronic inflammation', 'Necrosis only', 'Hemorrhage'], correctAnswer: 'Chronic inflammation', explanation: '' },
  { id: 'i7', text: 'Which of the following cells produces antibodies?', options: ['T lymphocytes', 'Neutrophils', 'Plasma cells', 'Macrophages'], correctAnswer: 'Plasma cells', explanation: '' },
  { id: 'i8', text: 'Macrophages originate from:', options: ['Platelets', 'Monocytes', 'Fibroblasts', 'Epithelial cells'], correctAnswer: 'Monocytes', explanation: '' },
  { id: 'i9', text: 'A key function of macrophages is:', options: ['Oxygen transport', 'Phagocytosis and antigen presentation', 'Hormone production', 'Keratin formation'], correctAnswer: 'Phagocytosis and antigen presentation', explanation: '' },
  { id: 'i10', text: 'Epithelioid cells are derived from:', options: ['Lymphocytes', 'Macrophages', 'Neutrophils', 'Fibroblasts'], correctAnswer: 'Macrophages', explanation: '' },
  { id: 'c1', text: 'Active hyperemia was accompanied with:', options: ['Lung diseases', 'Congestive heart failure', 'Inflammation', 'All of the mentioned'], correctAnswer: 'Inflammation', explanation: '' },
  { id: 'c2', text: 'Acute local venous congestion was seen in:', options: ['Brown induration of lung', 'Intestinal obstruction', 'Inflammation', 'Cardiac diseases'], correctAnswer: 'Intestinal obstruction', explanation: '' },
  { id: 'c3', text: 'Hemoptysis means hemorrhage from:', options: ['Nose', 'Lung', 'Stomach', 'Colon'], correctAnswer: 'Lung', explanation: '' },
  { id: 'c4', text: 'Ecchymotic hemorrhage is seen in:', options: ['Pin point', 'Spots (less than 10 mm)', 'Large spherical mass', 'diffuse flat irregular areas'], correctAnswer: 'Spots (less than 10 mm)', explanation: '' },
  { id: 'c5', text: 'Red thrombus was seen in:', options: ['Arteries', 'Vein', 'Capillaries', 'All answers'], correctAnswer: 'Vein', explanation: '' },
  { id: 'c6', text: 'White thrombus was consisted mostly from:', options: ['Platelets', 'Fibrin', 'Fibrin in addition leukocytes', 'RBCs'], correctAnswer: 'Platelets', explanation: '' },
  { id: 'c7', text: 'Chronic general venous congestion was seen in:', options: ['Chronic pulmonary diseases', 'Intestinal obstruction', 'Inflammation', 'All answers'], correctAnswer: 'Chronic pulmonary diseases', explanation: '' },
  { id: 'c8', text: 'Hypostatic congestion was seen:', options: ['After death', 'Under gravity effect', 'Inflammation', 'Obstruction of vein'], correctAnswer: 'Under gravity effect', explanation: '' },
  { id: 'c10', text: 'Brown induration seen in:', options: ['Chronic pulmonary congestion', 'Chronic hepatic congestion', 'Inflammation', 'Intestinal obstruction'], correctAnswer: 'Chronic pulmonary congestion', explanation: '' },
  { id: 'c11', text: 'Melena means hemorrhage from:', options: ['Nose', 'Lung', 'Stomach', 'Anus'], correctAnswer: 'Stomach', explanation: 'Medical note: from upper GI bleed.' },
  { id: 'c12', text: 'Hematemesis means hemorrhage from:', options: ['Nose', 'Lung', 'Stomach', 'Colon'], correctAnswer: 'Stomach', explanation: 'Vomiting blood.' },
  { id: 'c13', text: 'Round clear vacuoles within the cytoplasm of the cells indicates:', options: ['Cloudy swelling', 'Fatty changes', 'Glycogen accumulation', 'Fibrinoid necrosis'], correctAnswer: 'Fatty changes', explanation: '' },
  { id: 'tf1', text: 'True or False: Neutrophils are the first cells to arrive at the site of inflammation.', options: ['True', 'False'], correctAnswer: 'True', explanation: '' },
  { id: 'tf2', text: 'True or False: Neutrophils are long-lived cells that persist for weeks in tissues.', options: ['True', 'False'], correctAnswer: 'False', explanation: 'They typically survive for 24 hours.' },
  { id: 'tf3', text: 'True or False: Eosinophils are mainly involved in parasitic infections and allergic reactions.', options: ['True', 'False'], correctAnswer: 'True', explanation: '' },
  { id: 'tf4', text: 'True or False: Basophils play no role in hypersensitivity reactions.', options: ['True', 'False'], correctAnswer: 'False', explanation: 'They are important in hypersensitivity.' },
  { id: 'tf5', text: 'True or False: Lymphocytes are commonly seen in acute inflammation.', options: ['True', 'False'], correctAnswer: 'False', explanation: 'They are associated with chronic inflammation.' },
  { id: 'tf6', text: 'True or False: Plasma cells are responsible for antibody production.', options: ['True', 'False'], correctAnswer: 'True', explanation: '' },
  { id: 'tf7', text: 'True or False: Macrophages originate from monocytes in the blood.', options: ['True', 'False'], correctAnswer: 'True', explanation: '' },
  { id: 'tf8', text: 'True or False: Macrophages have no role in antigen presentation.', options: ['True', 'False'], correctAnswer: 'False', explanation: 'They are key antigen-presenting cells.' },
  { id: 'tf9', text: 'True or False: Epithelioid cells are highly phagocytic compared to macrophages.', options: ['True', 'False'], correctAnswer: 'False', explanation: 'Epithelioid cells are less phagocytic but highly secretory.' },
  { id: 'tf10', text: 'True or False: Giant cells are formed by fusion of macrophages.', options: ['True', 'False'], correctAnswer: 'True', explanation: '' }
];

let isDarkMode = false;
let view = 'start'; 
let questions = [];
let currentIdx = 0;
let answers = {};
let submittedCurrent = false;

let useTimer = true;
let timeRemaining = 3600;
let timerInterval = null;

let navSearch = '';
let navFilter = 'all';

let reviewSearch = '';
let reviewFilter = 'all';

function playSuccessSound() {
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.1);
        gain.gain.setValueAtTime(0, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.2, ctx.currentTime + 0.05);
        gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.3);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.3);
    } catch(e) {}
}

function playErrorSound() {
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(300, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.2);
        gain.gain.setValueAtTime(0, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.2, ctx.currentTime + 0.05);
        gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.3);
        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 0.3);
    } catch(e) {}
}

function shuffleArray(array) {
  const newArr = [...array];
  for (let i = newArr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
  }
  return newArr;
}

function startQuiz() {
    let shuffledQ = shuffleArray([...rawQuestions]).slice(0, 100);
    shuffledQ = shuffledQ.map(q => ({ ...q, options: shuffleArray([...q.options]) }));
    questions = shuffledQ;
    currentIdx = 0;
    answers = {};
    submittedCurrent = false;
    view = 'quiz';
    if (useTimer) {
        timeRemaining = shuffledQ.length * 60;
        startTimer();
    }
    render();
}

function startTimer() {
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        timeRemaining--;
        const timerEl = document.getElementById('timer-display');
        if(timerEl) {
           timerEl.innerHTML = `<i data-lucide="clock" class="w-4 h-4"></i> ${formatTime(timeRemaining)}`;
           if (timeRemaining < 300) timerEl.classList.add('text-app-error');
           lucide.createIcons();
        }
        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            endQuiz();
        }
    }, 1000);
}

function stopTimer() {
    if (timerInterval) clearInterval(timerInterval);
}

function selectAnswer(option) {
    if (submittedCurrent) return;
    const currentQ = questions[currentIdx];
    const isCorrect = option === currentQ.correctAnswer;
    if (isCorrect) playSuccessSound();
    else playErrorSound();
    
    answers[currentQ.id] = option;
    submittedCurrent = true;
    render();
}

function nextQuestion() {
    if (currentIdx < questions.length - 1) {
        currentIdx++;
        submittedCurrent = answers[questions[currentIdx].id] !== undefined;
        render();
    } else {
        endQuiz();
    }
}

function prevQuestion() {
    if (currentIdx > 0) {
        currentIdx--;
        submittedCurrent = answers[questions[currentIdx].id] !== undefined;
        render();
    }
}

function endQuiz() {
    stopTimer();
    view = 'results';
    render();
}

function formatTime(seconds) {
    if (seconds < 0) seconds = 0;
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
}

function toggleDarkMode() {
    isDarkMode = !isDarkMode;
    if (isDarkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
    render();
}

function render() {
    const appEl = document.getElementById('app');
    if (!appEl) return;
    
    if (view === 'start') appEl.innerHTML = renderStart();
    else if (view === 'quiz') appEl.innerHTML = renderQuiz();
    else if (view === 'results') appEl.innerHTML = renderResults();
    else if (view === 'review') appEl.innerHTML = renderReview();
    
    lucide.createIcons();
    attachListeners();
}

function renderStart() {
    return `
    <div class="min-h-screen flex flex-col items-center justify-center p-6 bg-app-bg transition-colors duration-300">
        <div class="absolute top-4 right-4">
            <button id="btn-dark-mode" class="p-3 rounded-full glass-panel hover:bg-app-hover transition text-app-text-sec">
                <i data-lucide="${isDarkMode ? 'sun' : 'moon'}" class="${isDarkMode ? 'text-app-warning' : ''}"></i>
            </button>
        </div>
        
        <div class="glass-panel p-10 max-w-xl w-full rounded-3xl text-center">
            <div class="flex justify-center mb-6">
                <div class="bg-app-bg-sec p-4 rounded-2xl border border-app-border">
                    <i data-lucide="activity" class="text-app-primary w-12 h-12"></i>
                </div>
            </div>
            <h1 class="text-3xl md:text-5xl font-bold mb-4 tracking-tight text-app-text">Pathology Exam Prep</h1>
            <p class="text-app-text-sec mb-8 px-4 leading-relaxed">Master veterinary pathology with our adaptive examination bank. Features randomized questions, real-time analytics, and comprehensive review mode.</p>
            
            <div class="bg-app-bg-sec rounded-2xl p-6 mb-8 flex items-center justify-between border border-app-border">
                <div class="flex items-center gap-3">
                    <i data-lucide="clock" class="text-app-secondary"></i>
                    <span class="font-medium text-app-text">Exam Timer</span>
                </div>
                <label class="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" id="timer-toggle" class="sr-only peer" ${useTimer ? 'checked' : ''}>
                    <div class="w-11 h-6 bg-app-border peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-app-primary"></div>
                </label>
            </div>

            <button id="btn-start" class="w-full py-4 bg-app-primary hover:bg-app-primary-hover text-white rounded-xl font-semibold text-lg transition-all shadow-glow-primary flex justify-center items-center gap-2">
                Start Assessment <i data-lucide="chevron-right"></i>
            </button>
        </div>
        <footer class="absolute bottom-4 text-app-text-muted text-sm font-medium">𝕶𝖆𝖗𝖊𝖊𝖒</footer>
    </div>`;
}

function renderQuiz() {
    const q = questions[currentIdx];
    const answered = answers[q.id];
    let isCorrectInfo = false;
    if (submittedCurrent) {
        isCorrectInfo = answered === q.correctAnswer;
    }
    
    const progressPercent = ((currentIdx + 1) / questions.length) * 100;
    
    let correctCount = 0; let wrongCount = 0; let unansweredCount = questions.length;
    Object.keys(answers).forEach(qId => {
        const cq = questions.find(x => x.id === qId);
        if (cq.correctAnswer === answers[qId]) correctCount++;
        else wrongCount++;
        unansweredCount--;
    });

    let navGridHTML = '';
    questions.forEach((qu, i) => {
        const isMatch = qu.text.toLowerCase().includes(navSearch.toLowerCase());
        const ansInfo = answers[qu.id];
        
        if (!isMatch) return;
        if (navFilter === 'answered' && !ansInfo) return;
        if (navFilter === 'unanswered' && ansInfo) return;
        if (navFilter === 'correct' && ansInfo !== qu.correctAnswer) return;
        if (navFilter === 'incorrect' && (!ansInfo || ansInfo === qu.correctAnswer)) return;

        let btnClass = "aspect-square rounded-[7px] border-[1.5px] text-[11px] font-semibold flex items-center justify-center transition-colors font-sans cursor-pointer ";
        
        if (i === currentIdx) {
            btnClass += "bg-app-primary border-app-primary text-white shadow-glow-primary transform scale-[1.12] z-10";
        } else if (ansInfo) {
            if (ansInfo === qu.correctAnswer) btnClass += "bg-app-correct-bg border-app-correct-border text-app-success";
            else btnClass += "bg-app-wrong-bg border-app-wrong-border text-app-error";
        } else {
            btnClass += "bg-app-bg-sec border-app-border text-app-text-sec hover:border-app-primary hover:text-app-primary";
        }

        navGridHTML += `<button class="nav-btn ${btnClass}" data-idx="${i}">${i + 1}</button>`;
    });

    return `
    <div class="min-h-screen py-6 px-4 md:px-8 flex flex-col bg-app-bg transition-colors duration-300">
        <header class="max-w-5xl w-full mx-auto mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <div class="flex-1 w-full">
                <div class="flex items-center justify-between mb-2 text-sm font-medium text-app-text-sec">
                    <span>Question ${currentIdx + 1} of ${questions.length}</span>
                    <span>${Math.round(progressPercent)}%</span>
                </div>
                <div class="w-full bg-app-bg-sec border border-app-border rounded-full h-2 overflow-hidden flex">
                    <div class="h-full bg-app-progress transition-all duration-300" style="width: ${progressPercent}%"></div>
                </div>
            </div>
            <div class="flex gap-4 items-center self-end md:self-center">
                ${useTimer ? `<div id="timer-display" class="glass-panel px-4 py-2 rounded-full font-mono text-sm flex items-center gap-2 text-app-text"><i data-lucide="clock" class="w-4 h-4"></i> ${formatTime(timeRemaining)}</div>` : ''}
                <button id="btn-dark-mode-quiz" class="p-2 rounded-full glass-panel text-app-text-sec hover:bg-app-hover transition">
                    <i data-lucide="${isDarkMode ? 'sun' : 'moon'}" class="${isDarkMode ? 'text-app-warning' : ''}"></i>
                </button>
            </div>
        </header>

        <div class="flex-1 max-w-6xl w-full mx-auto grid md:grid-cols-[1fr_320px] gap-8">
            <div class="flex flex-col">
                <div class="glass-panel p-6 md:p-8 rounded-2xl w-full max-w-3xl mx-auto relative overflow-hidden transition-all duration-300 ${submittedCurrent && isCorrectInfo ? 'ring-4 ring-app-correct-border/50 shadow-glow-correct' : ''} ${submittedCurrent && !isCorrectInfo && answered ? 'ring-4 ring-app-wrong-border/50 shadow-glow-wrong' : ''}">
                    
                    <h2 class="text-xl md:text-2xl font-semibold mb-8 text-app-text leading-relaxed">${q.text}</h2>
                    
                    <div class="space-y-3">
                        ${q.options.map((opt) => {
                            let isSelected = answered === opt;
                            let isActuallyCorrect = opt === q.correctAnswer;
                            let btnClass = "w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex justify-between items-center outline-none ";
                            
                            if (!submittedCurrent) {
                                btnClass += "cursor-pointer border-app-border hover:border-app-secondary hover:bg-app-hover bg-app-card text-app-text";
                            } else {
                                if (isActuallyCorrect) btnClass += "border-app-correct-border bg-app-correct-bg text-app-success scale-[1.02] shadow-sm ";
                                else if (isSelected && !isActuallyCorrect) btnClass += "border-app-wrong-border bg-app-wrong-bg text-app-error ";
                                else btnClass += "border-app-border opacity-60 bg-app-card cursor-not-allowed text-app-text-muted ";
                            }

                            return `<button ${submittedCurrent ? 'disabled' : ''} class="opt-btn ${btnClass}" data-opt="${opt.replace(/"/g, '&quot;')}">
                                <span class="font-medium">${opt}</span>
                                <div class="flex items-center gap-2">
                                  ${submittedCurrent && isActuallyCorrect ? '<i data-lucide="check-circle-2" class="text-app-success"></i>' : ''}
                                  ${submittedCurrent && isSelected && !isActuallyCorrect ? '<i data-lucide="x-circle" class="text-app-error"></i>' : ''}
                                </div>
                            </button>`;
                        }).join('')}
                    </div>

                    ${submittedCurrent && q.explanation ? `<div class="mt-6 p-4 rounded-xl bg-app-bg-sec text-app-text-sec border border-app-border text-sm"><strong>Note:</strong> ${q.explanation}</div>` : ''}
                </div>

                <div class="flex justify-between mt-8 max-w-3xl w-full mx-auto">
                    <button id="btn-prev" ${currentIdx === 0 ? 'disabled' : ''} class="px-6 py-3 rounded-xl glass-panel flex items-center gap-2 font-medium disabled:opacity-50 hover:bg-app-hover text-app-text transition">
                        <i data-lucide="chevron-left"></i> <span class="hidden sm:inline">Previous</span>
                    </button>
                    <button id="btn-next" class="px-8 py-3 rounded-xl bg-app-primary text-white flex items-center gap-2 font-semibold hover:bg-app-primary-hover transition shadow-glow-primary">
                        ${currentIdx === questions.length - 1 ? 'Finish Exam' : '<span class="hidden sm:inline">Next</span> <i data-lucide="chevron-right"></i>'}
                    </button>
                </div>
            </div>

            <div class="hidden md:flex flex-col w-full shrink-0 gap-4 self-start sticky top-6 h-[calc(100vh-8rem)] min-h-[500px] mb-8">
                <!-- Stats Card -->
                <div class="glass-panel rounded-2xl p-5 shrink-0">
                    <h3 class="text-xs font-bold uppercase tracking-wider text-app-text-muted mb-4">Statistics</h3>
                    <div class="grid grid-cols-2 gap-3">
                        <div class="bg-app-bg-sec rounded-xl p-3 text-center border border-app-border">
                            <div class="text-2xl font-bold text-app-success">${correctCount}</div>
                            <div class="text-[10px] text-app-text-sec font-medium uppercase mt-1">Correct</div>
                        </div>
                        <div class="bg-app-bg-sec rounded-xl p-3 text-center border border-app-border">
                            <div class="text-2xl font-bold text-app-error">${wrongCount}</div>
                            <div class="text-[10px] text-app-text-sec font-medium uppercase mt-1">Incorrect</div>
                        </div>
                        <div class="bg-app-bg-sec rounded-xl p-3 text-center border border-app-border">
                            <div class="text-2xl font-bold text-app-secondary">${unansweredCount}</div>
                            <div class="text-[10px] text-app-text-sec font-medium uppercase mt-1">Remaining</div>
                        </div>
                        <div class="bg-app-bg-sec rounded-xl p-3 text-center border border-app-border">
                            <div class="text-2xl font-bold text-app-warning">${correctCount * 10}</div>
                            <div class="text-[10px] text-app-text-sec font-medium uppercase mt-1">Points</div>
                        </div>
                    </div>
                </div>

                <!-- Nav Card -->
                <div class="glass-panel rounded-2xl p-5 flex flex-col flex-1 min-h-0 overflow-hidden">
                    <h3 class="text-xs font-bold uppercase tracking-wider text-app-text-muted mb-4 shrink-0">Navigator</h3>
                    
                    <div class="relative mb-3 shrink-0">
                        <i data-lucide="search" class="absolute left-3 top-2.5 text-app-text-muted w-4 h-4"></i>
                        <input type="text" id="nav-search" value="${navSearch}" placeholder="Search questions..." class="w-full pl-9 pr-3 py-2 text-sm bg-app-bg border border-app-border rounded-lg focus:outline-none focus:ring-2 focus:ring-app-primary text-app-text" />
                    </div>

                    <div class="flex flex-wrap gap-1.5 mb-4 shrink-0">
                        ${['all', 'answered', 'unanswered', 'correct', 'incorrect'].map(f => `
                            <button class="filter-btn px-2.5 py-1 text-[11px] font-semibold rounded-full border transition-colors capitalize ${navFilter === f ? 'bg-app-primary border-app-primary text-white' : 'bg-app-bg-sec border-app-border text-app-text-sec hover:border-app-primary hover:text-app-primary'}" data-filter="${f}">${f}</button>
                        `).join('')}
                    </div>

                    <div class="grid grid-cols-6 gap-[5px] overflow-y-auto pr-1 flex-1 min-h-0 sidebar-scrollbar content-start pb-2">
                        ${navGridHTML}
                    </div>
                </div>

                <button id="btn-end-early" class="w-full mt-2 py-3 bg-app-wrong-bg hover:opacity-80 border border-app-wrong-border text-app-error rounded-xl font-bold flex items-center justify-center transition-all text-sm shadow-sm shrink-0">End Exam Early</button>
            </div>
        </div>
        <footer class="mt-auto pt-8 pb-4 text-center text-app-text-muted text-sm font-medium">𝕶𝖆𝖗𝖊𝖊𝖒</footer>
    </div>`;
}

function renderResults() {
    let correctCount = 0; let wrongCount = 0;
    Object.keys(answers).forEach(qId => {
        const cq = questions.find(x => x.id === qId);
        if (cq.correctAnswer === answers[qId]) correctCount++;
        else wrongCount++;
    });
    const percentage = Math.round((correctCount / questions.length) * 100) || 0;
    const unansweredCount = questions.length - Object.keys(answers).length;

    let msg = "We recommend a comprehensive review of the material before retaking.";
    if (percentage >= 80) msg = "Outstanding performance! You are well prepared.";
    else if (percentage >= 60) msg = "Good effort, but there are areas to review further.";

    return `
    <div class="min-h-screen py-12 px-6 flex flex-col items-center bg-app-bg transition-colors duration-300">
        <div class="absolute top-4 right-4">
            <button id="btn-dark-mode-res" class="p-3 rounded-full glass-panel hover:bg-app-hover transition text-app-text-sec">
                <i data-lucide="${isDarkMode ? 'sun' : 'moon'}" class="${isDarkMode ? 'text-app-warning' : ''}"></i>
            </button>
        </div>
        <div class="glass-panel p-10 max-w-2xl w-full rounded-3xl text-center">
            <h2 class="text-3xl font-bold mb-2 text-app-text">Detailed Analysis</h2>
            <div class="text-7xl font-light mb-8 text-app-primary">${percentage}%</div>
            
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                <div class="p-4 rounded-2xl bg-app-bg-sec border border-app-border">
                    <div class="text-app-text-sec text-sm mb-1">Total</div>
                    <div class="text-2xl font-semibold text-app-text">${questions.length}</div>
                </div>
                <div class="p-4 rounded-2xl bg-app-correct-bg border border-app-correct-border">
                    <div class="text-app-success text-sm mb-1">Correct</div>
                    <div class="text-2xl font-semibold text-app-success">${correctCount}</div>
                </div>
                <div class="p-4 rounded-2xl bg-app-wrong-bg border border-app-wrong-border">
                    <div class="text-app-error text-sm mb-1">Incorrect</div>
                    <div class="text-2xl font-semibold text-app-error">${wrongCount}</div>
                </div>
                <div class="p-4 rounded-2xl bg-app-bg-sec border border-app-border">
                    <div class="text-app-text-sec text-sm mb-1">Skipped</div>
                    <div class="text-2xl font-semibold text-app-text">${unansweredCount}</div>
                </div>
            </div>
            
            <p class="text-app-text-sec mb-8 px-4">${msg}</p>

            <div class="flex gap-4 justify-center">
                <button id="btn-review" class="px-6 py-3 bg-app-bg-sec text-app-text border border-app-border rounded-xl font-medium hover:bg-app-hover transition flex items-center gap-2">
                    <i data-lucide="list"></i> Review Questions
                </button>
                <button id="btn-retake" class="px-6 py-3 bg-app-primary text-white rounded-xl font-medium hover:bg-app-primary-hover shadow-glow-primary transition flex items-center gap-2">
                    <i data-lucide="rotate-ccw"></i> Retake Exam
                </button>
            </div>
        </div>
        <footer class="mt-auto pt-8 text-app-text-muted text-sm font-medium">𝕶𝖆𝖗𝖊𝖊𝖒</footer>
    </div>`;
}

function renderReview() {
    const listHTML = questions.filter(q => {
        const isMatch = q.text.toLowerCase().includes(reviewSearch.toLowerCase());
        const state = answers[q.id];
        const isCorrect = state === q.correctAnswer;
        if (!isMatch) return false;
        if (reviewFilter === 'all') return true;
        if (reviewFilter === 'correct') return isCorrect;
        if (reviewFilter === 'incorrect') return state && !isCorrect;
        if (reviewFilter === 'unanswered') return !state;
        return true;
    }).map(q => {
        const selected = answers[q.id];
        let optsHtml = q.options.map(opt => {
            const isOptSelected = selected === opt;
            const isOptCorrect = q.correctAnswer === opt;
            let bgClass = "bg-app-bg-sec border-app-border text-app-text-sec";
            if (isOptCorrect) bgClass = "bg-app-correct-bg border-app-correct-border text-app-success ring-2 ring-app-correct-border/50";
            else if (isOptSelected && !isOptCorrect) bgClass = "bg-app-wrong-bg border-app-wrong-border text-app-error";

            return `<div class="p-3 rounded-lg border content-center ${bgClass} text-sm">
                ${opt}
                ${isOptCorrect ? '<span class="ml-2 text-xs uppercase tracking-wider font-semibold opacity-80">(Correct Answer)</span>' : ''}
                ${isOptSelected && !isOptCorrect ? '<span class="ml-2 text-xs uppercase font-semibold opacity-80">(Your Answer)</span>' : ''}
            </div>`;
        }).join('');

        return `<div class="glass-panel p-6 rounded-xl">
            <div class="flex gap-4">
                <div class="font-mono text-sm text-app-text-muted">Q${questions.findIndex(x=>x.id===q.id)+1}</div>
                <div class="flex-1">
                    <h3 class="font-medium text-lg text-app-text leading-relaxed mb-4">${q.text}</h3>
                    <div class="grid md:grid-cols-2 gap-3">${optsHtml}</div>
                    ${q.explanation ? `<div class="mt-4 p-3 bg-app-bg-sec text-app-text-sec border border-app-divider rounded-lg text-sm"><span class="font-semibold text-xs uppercase tracking-wider mb-1 block">Explanation</span>${q.explanation}</div>` : ''}
                </div>
            </div>
        </div>`;
    }).join('');

    return `
    <div class="min-h-screen flex flex-col py-8 px-4 max-w-4xl mx-auto w-full bg-app-bg transition-colors duration-300">
        <div class="flex justify-between items-center mb-8">
            <h1 class="text-3xl font-bold text-app-text">Review Mode</h1>
            <div class="flex gap-4">
                <button id="btn-dark-mode-rev" class="p-2 rounded-full glass-panel text-app-text-sec hover:bg-app-hover transition">
                    <i data-lucide="${isDarkMode ? 'sun' : 'moon'}" class="${isDarkMode ? 'text-app-warning' : ''}"></i>
                </button>
                <button id="btn-review-back" class="px-4 py-2 bg-app-bg-sec border border-app-border hover:bg-app-hover text-app-text rounded-lg transition text-sm font-medium">Back to Results</button>
            </div>
        </div>

        <div class="glass-panel p-4 rounded-xl mb-8 flex flex-col md:flex-row gap-4">
            <div class="relative flex-1">
                <i data-lucide="search" class="absolute left-3 top-3 text-app-text-muted w-5 h-5"></i>
                <input type="text" id="review-search" value="${reviewSearch}" placeholder="Search concepts or keywords..." class="w-full pl-10 pr-4 py-2 bg-app-bg-sec border border-app-border text-app-text rounded-lg focus:outline-none focus:ring-2 focus:ring-app-primary" />
            </div>
            <select id="review-filter" class="px-4 py-2 bg-app-bg-sec border border-app-border text-app-text rounded-lg outline-none focus:ring-2 focus:ring-app-primary">
                <option value="all" ${reviewFilter==='all'?'selected':''}>All Questions</option>
                <option value="correct" ${reviewFilter==='correct'?'selected':''}>Correctly Answered</option>
                <option value="incorrect" ${reviewFilter==='incorrect'?'selected':''}>Incorrectly Answered</option>
                <option value="unanswered" ${reviewFilter==='unanswered'?'selected':''}>Unanswered</option>
            </select>
        </div>

        <div class="space-y-6">
            ${listHTML || '<div class="text-center py-12 text-app-text-muted">No questions found matching your criteria.</div>'}
        </div>
        <footer class="mt-auto pt-12 pb-4 text-center text-app-text-muted text-sm font-medium">𝕶𝖆𝖗𝖊𝖊𝖒</footer>
    </div>`;
}

function attachListeners() {
    const el = (id) => document.getElementById(id);
    const qSAll = (sel) => document.querySelectorAll(sel);

    ['btn-dark-mode','btn-dark-mode-quiz','btn-dark-mode-res','btn-dark-mode-rev'].forEach(id => {
        if(el(id)) el(id).addEventListener('click', toggleDarkMode);
    });

    if (view === 'start') {
        if(el('btn-start')) el('btn-start').addEventListener('click', startQuiz);
        if(el('timer-toggle')) el('timer-toggle').addEventListener('change', (e) => useTimer = e.target.checked);
    } 
    else if (view === 'quiz') {
        if(el('btn-prev')) el('btn-prev').addEventListener('click', prevQuestion);
        if(el('btn-next')) el('btn-next').addEventListener('click', nextQuestion);
        if(el('btn-end-early')) el('btn-end-early').addEventListener('click', endQuiz);
        if(el('nav-search')) el('nav-search').addEventListener('input', (e) => { navSearch = e.target.value; render(); });
        
        qSAll('.opt-btn').forEach(btn => btn.addEventListener('click', (e) => {
            selectAnswer(btn.dataset.opt.replace(/&quot;/g, '"'));
        }));
        qSAll('.filter-btn').forEach(btn => btn.addEventListener('click', () => { 
            navFilter = btn.dataset.filter; 
            render(); 
        }));
        qSAll('.nav-btn').forEach(btn => btn.addEventListener('click', () => {
            currentIdx = parseInt(btn.dataset.idx);
            submittedCurrent = answers[questions[currentIdx].id] !== undefined;
            render();
        }));
    } 
    else if (view === 'results') {
        if(el('btn-review')) el('btn-review').addEventListener('click', () => { view = 'review'; render(); });
        if(el('btn-retake')) el('btn-retake').addEventListener('click', startQuiz);
    }
    else if (view === 'review') {
        if(el('btn-review-back')) el('btn-review-back').addEventListener('click', () => { view = 'results'; render(); });
        if(el('review-search')) el('review-search').addEventListener('input', (e) => { reviewSearch = e.target.value; render(); });
        if(el('review-filter')) el('review-filter').addEventListener('change', (e) => { reviewFilter = e.target.value; render(); });
    }
}

document.addEventListener('DOMContentLoaded', render);
