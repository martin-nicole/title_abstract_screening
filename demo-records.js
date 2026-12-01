/* Fictional records for the public demo. Nothing here is real research; nothing from the demo is sent anywhere. */
window.DEMO_RECORDS = [
  {
    record_id: 'D1',
    title: 'Aerobic exercise for adults with mild to moderate depression: a systematic review protocol',
    abstract: 'Background: Exercise is widely recommended for depression, but trial results vary. Objective: To assess the efficacy and safety of supervised aerobic exercise compared with usual care in adults with mild to moderate depression. Methods: We will search CENTRAL, MEDLINE and Embase, and include randomised and non-randomised studies. Two reviewers will screen records independently, extract data and assess risk of bias. We will pool outcomes in random-effects meta-analyses where appropriate and assess certainty with GRADE.',
    authors: 'Demo A; Demo B', year: '2026', journal: 'Demo Journal of Reviews', doi: '',
  },
  {
    record_id: 'D2',
    title: 'Diagnostic accuracy of point-of-care troponin tests for myocardial infarction: protocol for a systematic review',
    abstract: 'We will assess the sensitivity and specificity of point-of-care troponin assays for the diagnosis of acute myocardial infarction in emergency departments, using bivariate random-effects models for pooling.',
    authors: 'Demo C', year: '2026', journal: 'Demo Diagnostics', doi: '',
  },
  {
    record_id: 'D3',
    title: 'Vitamin D supplementation to prevent respiratory infections in children: protocol for a systematic review and meta-analysis',
    abstract: 'Background: Respiratory infections are a leading cause of childhood illness. Methods: We will include randomised trials of vitamin D supplementation in children aged 0 to 18 years. Primary outcome: number of acute respiratory infections. Secondary outcomes include adverse events. Study selection, extraction and risk-of-bias assessment will be done in duplicate. We will perform pairwise meta-analysis where trials are sufficiently similar.',
    authors: 'Demo D; Demo E; Demo F', year: '2026', journal: 'Demo Paediatrics Review', doi: '',
  },
  {
    record_id: 'D4',
    title: 'A scoping review of patient experiences of telehealth in rural communities: protocol',
    abstract: 'This scoping review will map the qualitative and quantitative literature on how patients in rural areas experience telehealth consultations. No effectiveness synthesis is planned.',
    authors: 'Demo G', year: '2026', journal: 'Demo Health Services', doi: '',
  },
  {
    record_id: 'D5',
    title: 'Comparative efficacy of six antihypertensive drug classes: protocol for a network meta-analysis',
    abstract: 'We will conduct a systematic review with network meta-analysis of randomised trials comparing six classes of antihypertensive drugs on blood pressure and cardiovascular events in adults, using a frequentist framework and the CINeMA approach to rate confidence.',
    authors: 'Demo H; Demo I', year: '2026', journal: 'Demo Cardiology', doi: '',
  },
  {
    record_id: 'D6',
    title: 'Update of a systematic review on physiotherapy for chronic low back pain: protocol',
    abstract: 'This protocol describes a planned update of our previously published Cochrane-style review on physiotherapy for chronic low back pain, using the same eligibility criteria with a new search to 2026. Efficacy and safety outcomes will be assessed.',
    authors: 'Demo J', year: '2026', journal: 'Demo Rehabilitation', doi: '',
  },
  {
    record_id: 'D7',
    title: 'Mindfulness-based programmes for anxiety in adolescents: systematic review protocol (third-assessor example)',
    abstract: 'We will include randomised and non-randomised comparative studies of mindfulness-based programmes in adolescents with anxiety symptoms or disorders and assess effects on anxiety, as well as harms. Meta-analysis will be conducted if feasible.\n\nThis record is here to show what a third assessor sees: the two earlier assessments appear below the decision buttons.',
    authors: 'Demo K; Demo L', year: '2026', journal: 'Demo Mental Health Reviews', doi: '',
  },
  {
    record_id: 'D8',
    title: 'Prevalence of rare genetic variants in a regional population: protocol for a systematic review (third-assessor example)',
    abstract: 'We will estimate the prevalence of a panel of rare genetic variants across regional populations. No intervention is assessed.\n\nThis is a second third-assessor example, where the first two assessors both chose Maybe.',
    authors: 'Demo M', year: '2026', journal: 'Demo Genetics', doi: '',
  },
];

/* Only for demo records that illustrate the third assessor's view: the first two assessments, unnamed. */
window.DEMO_EARLIER = {
  D7: [
    { label: 'Assessor 1', decision: 'Include', reason: '', note: '' },
    { label: 'Assessor 2', decision: 'Exclude', reason: 'Wrong population', note: 'Population may include adults as well as adolescents; unclear.' },
  ],
  D8: [
    { label: 'Assessor 1', decision: 'Maybe', reason: '', note: 'Prevalence focus, but genetic topic: check the eligibility criteria.' },
    { label: 'Assessor 2', decision: 'Maybe', reason: '', note: 'Not clear whether this informs clinical decisions.' },
  ],
};
