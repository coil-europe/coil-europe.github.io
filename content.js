// Editable content of the COIL website. Teachers can change anything here without touching the rest of the code.
// Dates are provisional until confirmed by the three universities.

window.COIL_CONTENT = {
  title: 'Comparing Europe with Data',
  subtitle: 'A Ulysseus COIL on comparative socio-economic data analysis',
  // The COIL is part of these courses (each student follows one of them at their home university)
  course: 'Econometrics · Advanced Data Analysis and Visualization',
  period: '19 October – 13 December 2026',
  provisional: false,

  universities: [
    {name: 'University of Seville', country: 'Spain', logo: 'img/us.svg', url: 'https://www.us.es'},
    {name: 'Technical University of Košice', country: 'Slovakia', logo: 'img/tuke.svg', url: 'https://www.tuke.sk'},
    {name: 'University of Montenegro', country: 'Montenegro', logo: 'img/uom.svg', url: 'https://www.ucg.ac.me'},
  ],

  teamIntro: 'The COIL is designed and run jointly by teachers from the three universities. We share the schedule, the dataset and the final projects, and each of us guides and grades the students of our own university.',
  teamWork: [
    'Week 1: joint online welcome session with all teachers and students (two slots).',
    'During the COIL: your home teacher follows your progress, answers your questions and grades your deliverables. Your team tutor meets your team in week 4.',
    'Week 5: joint workshop on regression in R and RStudio (Alena Mojsejová).',
    'Week 8: all teachers watch the video presentation of every team and give written feedback.',
    'At the end: the teachers coordinate the extra points and the certificates of participation.',
  ],

  // Team tutor (responsible teacher) of each student team (name as in teachers below), agreed on 22-oct-2026
  teamTutors: {'Team 1': 'Alena Mojsejová', 'Team 2': 'Alena Mojsejová', 'Team 3': 'Alena Mojsejová',
    'Team 4': 'Daniel Ruiz Romera', 'Team 6': 'Daniel Ruiz Romera', 'Team 5': 'Bojan Pejović', 'Team 7': 'Bojan Pejović'},
  // Name each team chose for itself
  teamNames: {'Team 1': 'MoSeKo', 'Team 2': 'Global Analyzers', 'Team 3': 'Analytical Staff', 'Team 4': 'Brainstorm', 'Team 5': 'La Mafia MonteSpania', 'Team 6': 'I Migliori', 'Team 7': 'R² Thinkers'},

  // Teaching team: {name, university, email, photo: 'img/team/file.jpg', bio: one sentence (optional)}
  teachers: [
    {name: 'Daniel Ruiz Romera', university: 'University of Seville', email: 'druiz8@us.es', bio: 'Department of Applied Economics II. Teaches econometrics; works on innovation policy, entrepreneurship, academic spin-offs and EU funding for firms.', photo: 'img/team/daniel-ruiz-romera.jpg'},
    {name: 'Alena Mojsejová', university: 'Technical University of Košice', email: 'alena.mojsejova@tuke.sk', bio: 'Faculty of Economics (Applied Mathematics and Business Informatics). Teaches probability and statistics; works on income inequality and gender gaps.', photo: 'img/team/alena-mojsejova.jpg'},
    {name: 'Bojan Pejović', university: 'University of Montenegro', email: 'bojan.p@ucg.ac.me', bio: 'Faculty of Economics. Head of the Center for Statistical Analysis; teaches statistics and econometrics. PhD in Economics, University of Belgrade.', photo: 'img/team/bojan-pejovic.jpg'},
    {name: 'Víctor Ernesto Pérez León', university: 'University of Seville', email: 'vpleon@us.es', bio: 'Department of Applied Economics II. Teaches econometrics and business statistics; works on composite indicators, multicriteria analysis and sustainable tourism.', photo: 'img/team/victor-perez-leon.jpg'},
    {name: 'Dana Paľová', university: 'Technical University of Košice', email: 'dana.palova@tuke.sk', bio: 'Faculty of Economics (Applied Mathematics and Business Informatics). Teaches data analysis and visualisation; works on business intelligence and digital transformation.', photo: 'img/team/dana-palova.jpg'},
    {name: 'Tamara Backović', university: 'University of Montenegro', email: 'tassabacc@ucg.ac.me', bio: 'Faculty of Economics. Teaches econometrics and operations research; works on capital markets, energy and economic growth, and sustainability reporting.', photo: 'img/team/tamara-backovic-ucg.jpg'},
  ],

  outcomes: [
    'Collaborate effectively in virtual international teams.',
    'Compare economic and social phenomena across different national contexts.',
    'Communicate analytical findings to international audiences in English.',
    'Apply data analysis techniques to datasets from different countries.',
    'Reflect on how cultural and institutional differences influence data interpretation.',
  ],

  // Submission rules that apply to every week
  // submitLink (in each deliverable): upload link pasted by the teachers ('' = not published yet).
  // files: how to name the uploaded files (shown in the Submit section).
  deadline: 'Sunday, 23:59 CET',
  submission: 'this website: go to the Submit section and use the button of the deliverable',
  submitRules: [
    'One member of the team uploads the team files. Each student uploads his or her own individual reflection (deliverable 3).',
    'Name your files as shown in each deliverable, so that the teachers know which team they come from.',
    'You do not need an account of the University of Seville: the button opens an upload page where you type your name and choose the files.',
    'You will not see the files of other teams. After uploading, the page confirms that your files were received.',
    'Uploaded files cannot be replaced. If you need to correct one, upload it again with v2 at the end of its name: the teachers grade the last version received before the deadline.',
    'If you cannot meet a deadline, tell your team and your home teacher before it, not after.',
  ],

  // One entry per week (Monday date). Only weeks 2, 6 and 8 have a deliverable, due on the Sunday of that week.
  // Weeks without a deliverable show "goal": what the team should have ready by the end of the week.
  schedule: [
    {week: 1, start: '2026-10-19', phase: 'Orientation', title: 'Kick-off and intercultural orientation',
      activities: 'Joint online welcome session. Introductions and icebreaker in mixed groups. How the COIL works.',
      goal: 'Read this website and the student guide, attend the kick-off and agree with your team on a communication channel and a weekly meeting time.'},
    {week: 2, start: '2026-10-26', phase: 'Orientation', title: 'International teams and topic selection',
      activities: 'Teams with students from the three universities. Agree on working rules, tools and meeting times. Choose a socio-economic or public-policy question.',
      deliverable: {submitLink: 'https://uses0-my.sharepoint.com/:f:/g/personal/druiz8_us_es/IgDt84DgHo2jRYZyLjhr_0IxAc4R5Qqeec3cjK04vST_gck', number: 1, name: 'Team charter and topic proposal', who: 'Team', format: 'One PDF made with the Word template (Submit section), maximum 2 pages',
        files: ['Team X – Deliverable 1.pdf'],
        include: ['Team charter: team name, members and universities, roles, communication channel, weekly meeting time, how you take decisions, what you do if someone does not contribute.',
          'Topic proposal: research question, why it matters for Spain, Slovakia and Montenegro, 3–6 indicators from the COIL dataset (with their codes), countries and years, and the methods you expect to use.',
          'A short note on your use of AI tools (which tool, for what, and how you checked the result), or a sentence saying you did not use any.']}},
    {week: 3, start: '2026-11-02', phase: 'Data', title: 'Data collection and preparation',
      activities: 'Start from the COIL dataset; add national sources if needed. Document every variable.',
      goal: 'Your dataset is ready (one row per country and year) and every variable is documented in a data dictionary.'},
    {week: 4, start: '2026-11-09', phase: 'Data', title: 'Exploratory data analysis',
      activities: 'Team tutorial: a short online meeting of each team with its team tutor (see the Team section). Contact your tutor to agree on a day and time, and bring your research question, your data and your doubts. Descriptive statistics, distributions, missing values, first visual comparisons of Spain, Slovakia and Montenegro within Europe. Section 0 of the methods module (Resources) shows how, step by step.',
      goal: 'Descriptive statistics and first charts are done, and the team agrees on what the data show.'},
    {week: 5, start: '2026-11-16', phase: 'Methods', title: 'Regression and classification',
      activities: 'Joint regression workshop in R and RStudio, led by Alena Mojsejová (Sessions section). Relationships between indicators across European countries and over time, and simple classification models. Interpreting results in different institutional contexts.',
      goal: 'Your regression or classification model is estimated and interpreted.'},
    // Changed on 26-nov-2026: no clustering workshop; deliverable 2 = descriptive statistics + regression only, deadline extended to Thursday 3 December.
    {week: 6, start: '2026-11-23', phase: 'Methods', title: 'Analysis report',
      activities: 'Finish your descriptive statistics and your regression or classification model, and write the analysis report (deliverable 2). There is no joint session this week. Clustering and PCA are not part of deliverable 2.',
      deliverable: {due: '2026-12-03', note: 'Deadline extended to Thursday 3 December. The report covers descriptive statistics and regression (or classification) only: clustering and PCA are not required.',
        submitLink: 'https://uses0-my.sharepoint.com/:f:/g/personal/druiz8_us_es/IgDz_jaMSNu4Tb8oQCcxRwlQAeClYW5ZI3mU-MKE7u8Fc_w', number: 2, name: 'Analysis report', who: 'Team', format: 'Report made with the Word template, saved as PDF + your analysis file (Python or R notebook, Gretl script or Power BI file). Add your dataset only if you used data from outside the COIL dataset',
        files: ['Team X – Deliverable 2.pdf', 'Team X – Deliverable 2 – Analysis (.ipynb, .Rmd, .qmd, .inp, .gretl or .pbix)'],
        include: ['Data: the dataset you analysed and a data dictionary (name, code, definition, unit, source and years of every variable), with missing values and how you handled them.',
          'Exploratory analysis: descriptive statistics and at least three charts, one comparing Spain, Slovakia and Montenegro with the rest of Europe.',
          'Regression or classification: model specification, results table and interpretation in plain English.',
          'Limitations (sample size, missing data, causality) and your three main conclusions.',
          'A short note on your use of AI tools (which tool, for what, and how you checked the result), or a sentence saying you did not use any.']}},
    {week: 7, start: '2026-11-30', phase: 'Communication', title: 'Dashboard, feedback and rehearsal',
      activities: 'Design the dashboard for a non-specialist audience, exchange feedback with another team, prepare the presentation and rehearse it online.',
      goal: 'Final dashboard and slides ready after feedback from another team; the presentation has been rehearsed.'},
    // Changed on 4-dec-2026: no joint session in week 8; each team records a video presentation instead.
    {week: 8, start: '2026-12-07', phase: 'Presentation', title: 'Video presentation and reflection',
      activities: 'Record your team video presentation (maximum 10 minutes, every member presents a part with the camera on) and upload it with your slides. There is no joint session this week. Write your final reflection.',
      deliverable: {submitLink: 'https://uses0-my.sharepoint.com/:f:/g/personal/druiz8_us_es/IgDehibFuVQLTpNLiAGMQdceAQzV73bbAqfZzPBQzvZqPJ8', number: 3, name: 'Video presentation and reflection', who: 'Team (slides and video) + individual (reflection)',
        format: 'Video of 10 minutes at most (.mp4) + slides made with the PowerPoint template (maximum 10 slides, dashboard included) + one-page individual reflection made with the Word template, saved as PDF',
        files: ['Team X – Video.mp4', 'Team X – Slides (.pptx or .pdf)', 'Team X – Surname – Reflection.pdf'],
        note: 'Record the video as a Microsoft Teams meeting of your team (with recording on and your slides shared) or as a PowerPoint recording, and export it as .mp4. The video, the slides and the reflections are all due on Sunday 13 December at 23:59 CET.',
        include: ['Dashboard, in your slides (a screenshot, and the link if it is online): your question, the data, three key findings and limitations, for a non-specialist audience.',
          'Video presentation of 10 minutes at most: every team member presents a part, with the camera on. This is required to receive the extra points.',
          'Final individual reflection (300–400 words): what did you learn about data analysis, about working internationally and about yourself?',
          'A short note on your use of AI tools (which tool, for what, and how you checked the result), or a sentence saying you did not use any.']}},
  ],

  // Joint online sessions (Microsoft Teams) with students and teachers of the three universities.
  // Every session is given twice (slots A and B), at two different times, with the same content.
  // poll: link to the vote on the dates and times (e.g. Microsoft Forms), shown until the meeting links are published.
  // slots: when = day and time of each slot; link = its Teams meeting link, pasted here by the teachers ('' = not published yet).
  // recording: link to the recording, pasted after the session ('' = not yet). slides: PDF of the session slides.
  sessionsIntro: 'There are four joint online sessions with students and teachers of the three universities, on Microsoft Teams, of 45 minutes at most: the kick-off, feedback on your proposals, a regression workshop and a last session on your final video. The final presentation (week 8) is a video recorded by each team, not a session. Some sessions are given twice, at two different times, so that they fit the timetables of the three universities; others are one session for all teams. If you cannot attend, the recording and the slides of every session are published here afterwards. The rest of the time you work with your team: meet at least once a week, and ask your home teacher whenever you need help.',
  sessionRules: [
    'The link to each session is published on this website (Sessions section and Home page). You do not need an account of another university: open the link and join from the browser or the Teams app.',
    'When a session is given in two slots (A and B), the content is the same and your team attends one slot together, because part of the session is work in team break-out rooms.',
    'Please turn your camera on during the sessions, and especially in the break-out rooms: your teammates need to see who they are working with. Join on time and use your real name.',
    'The language of all sessions is English.',
    'The plenary parts of every session are recorded (one slot when there are two), and the recording and the slides are published on this website (Sessions section) for students who could not attend. Break-out rooms are never recorded. The recordings are shared only with the students of the COIL: when you open one, enter the e-mail address you gave your home teacher, and you will receive a code by e-mail to watch it.',
    'If you cannot attend a session, tell your home teacher and your team in advance, and watch the recording before the next team meeting.',
  ],
  sessions: [
    {week: 1, recording: [{label: 'Slot A', url: 'https://uses0-my.sharepoint.com/:v:/g/personal/druiz8_us_es/IQChnZx7qU39SKnDmzd62E0wAZt-Xl250Q0siMpVnRV8150?e=w9QCBp'}, {label: 'Slot B', url: 'https://uses0-my.sharepoint.com/:v:/g/personal/druiz8_us_es/IQD1aYDKeXEFSooEEFoQ0WedAYzvtluQK4_1QSleEU4OBxM?e=y0HRPP'}], slides: 'docs/slides/COIL_1_kickoff.pdf', title: 'Kick-off', duration: '45 minutes', poll: '',
      slots: [{label: 'Slot A', when: 'Thursday 22 October 2026, 14:00 (Central European time)', link: 'https://teams.microsoft.com/l/meetup-join/19%3ameeting_ZTFlYjU5MzctNzdhZC00MzQ4LWE5NjYtNTVhNjAzNDMzYTRj%40thread.v2/0?context=%7b%22Tid%22%3a%22ef4a684e-81b5-491c-a98e-c7b31be6c469%22%2c%22Oid%22%3a%22d269657e-26b2-408a-800a-80d893543b04%22%7d'}, {label: 'Slot B', when: 'Thursday 22 October 2026, 15:00 (Central European time)', link: 'https://teams.microsoft.com/meet/3314969552857291?p=cxm6UTGRM5W93D8Tr2'}],
      goal: 'Meet the people you will work with, understand how the COIL works and hold your first team meeting.',
      prepare: ['Read the student guide and the schedule.', 'Check your team and your slot (sent by your home teacher before the session).', 'Think of one surprising fact or figure about the economy or society of your country.'],
      agenda: [
        {min: 5, item: 'Welcome from the teachers of the three universities. What is a COIL and what is Ulysseus.'},
        {min: 10, item: 'How the COIL works: this website, the schedule, three deliverables, the dataset, extra points and certificate.'},
        {min: 25, item: 'First team meeting in break-out rooms (teams and their slot are announced by the teachers before the session, with students from the three universities): introduce yourself with your fact about your country, choose a communication channel and a weekly meeting time.'},
        {min: 5, item: 'Questions and closing.'},
      ]},
    // Changed on 6-nov-2026: no live demos (teams have chosen their tools); feedback on deliverable 1 instead.
    // slides may be one path or a list of {label, url}.
    {week: 3, recording: 'https://uses0-my.sharepoint.com/:v:/g/personal/druiz8_us_es/IQD7M06hUiLbSYSiCi-u1_-MAfJACFQt-Fq1nq-9CX2AsT4?e=2IHM1c', slides: [{label: 'Feedback slides', url: 'docs/slides/COIL_2_feedback_deliverable1.pdf'}, {label: 'Data workshop slides', url: 'docs/slides/COIL_2_data_workshop.pdf'}], title: 'Feedback on proposals and data questions', duration: '45 minutes', poll: '',
      slots: [{label: 'All teams', when: 'Friday 6 November 2026, 14:00 (Central European time)', link: 'https://teams.microsoft.com/l/meetup-join/19%3ameeting_OGU1NmY5ZTMtYjY0Zi00M2UyLWI0NmItMzNkNDg1ZmYxNThm%40thread.v2/0?context=%7b%22Tid%22%3a%22ef4a684e-81b5-491c-a98e-c7b31be6c469%22%2c%22Oid%22%3a%22d269657e-26b2-408a-800a-80d893543b04%22%7d'}],
      goal: 'Know what to fix in your proposal before the analysis starts, and leave with your questions answered.',
      prepare: ['Join with your camera on, especially in the break-out rooms.', 'Download the COIL dataset from the Data section.', 'Bring your team\'s research question and your doubts.',
        'For loading the data in Python, R, Gretl or Power BI, see the data workshop slides (step by step for each tool).'],
      agenda: [
        {min: 10, item: 'General feedback on deliverable 1: indicators in the dataset, gaps for Montenegro, research question and sample.'},
        {min: 35, item: 'Break-out rooms: each team with its team tutor, on its proposal, its data and its questions. When your team has finished, you can leave.'},
      ]},
    // Changed on 6-nov-2026: week 5 = regression workshop in R/RStudio (Alena), week 6 = clustering workshop (Daniel).
    {week: 5, recording: '', slides: '', title: 'Regression workshop in R and RStudio', duration: '45 minutes', poll: '', teacher: 'Alena Mojsejová',
      slots: [{label: 'All teams', when: 'Friday 20 November 2026, 14:00 (Central European time)', link: 'https://teams.microsoft.com/l/meetup-join/19%3ameeting_MTBiNjQxZTUtMWM2NC00ZWVhLWIwMGEtM2E2YzBiNDRlMWQy%40thread.v2/0?context=%7b%22Tid%22%3a%22ef4a684e-81b5-491c-a98e-c7b31be6c469%22%2c%22Oid%22%3a%22d269657e-26b2-408a-800a-80d893543b04%22%7d'}],
      goal: 'Estimate and interpret a linear regression with your own data in R and RStudio.',
      prepare: ['Install R and RStudio (both free) and open the COIL dataset once.', 'Bring your research question and the two or three variables of your model.',
        'Section 2 of the methods module (Resources) explains regression step by step.',
        'After the session: the workshop R script is in Resources (Course materials). Save it in the same folder as COIL_dataset.xlsx and run it step by step.'],
      agenda: [
        {min: 0, item: 'Regression in R and RStudio with the COIL data: estimating the model and reading the results table, led by Alena Mojsejová.'},
        {min: 0, item: 'Questions from the teams about their own models.'},
      ]},
    // Week 6 clustering workshop cancelled on 26-nov-2026; week 8 session replaced by team videos on 4-dec-2026.
    // Added on 8-dec-2026: last live session (4 December), recap and instructions for the final video.
    // held: true = the session already took place (no "links will be published" note).
    {week: 7, held: true, recording: 'https://uses0-my.sharepoint.com/:v:/g/personal/druiz8_us_es/IQAlbu2IhJbUT4fYSE-2tQiUAZYlW70ggaryrtRxUGQgHBE?e=hRKUIB', slides: 'docs/slides/COIL_4_final_video_presentations.pdf', title: 'Last live session: the road to your final video', duration: '45 minutes', poll: '',
      slots: [{label: 'All teams', when: 'Friday 4 December 2026, 14:00 (Central European time)', link: ''}],
      goal: 'Look back at the COIL and know exactly how to record and upload your final video and your reflection (deliverable 3).',
      prepare: ['After the session: use the PowerPoint template (Resources) for your slides and the Word template (Submit) for your reflection.'],
      agenda: [
        {min: 5, item: 'Looking back: the COIL in numbers, our journey and our seven teams.'},
        {min: 10, item: 'The final video: rules, structure of the slides, what makes a good slide and how to record.'},
        {min: 5, item: 'What to upload and when (Sunday 13 December, 23:59 CET), extra points and your reflection.'},
        {min: 5, item: 'Questions and group photo.'},
      ]},
  ],

  // Why join: intro, two highlights and a grid of benefits (icon: grade, certificate, globe, portfolio, skills, thesis, internship, network)
  benefits: {
    intro: 'Eight weeks, three universities, one real data project. This is what you get.',
    points: [
      {value: '+1', scale: '/ 10', where: 'University of Seville'},
      {value: '+20', scale: '/ 100', where: 'Technical University of Košice · University of Montenegro'},
    ],
    pointsNote: 'Extra points on your course grade for students who appear in their team\'s final video presentation.',
    certificate: 'Certificate of participation in a Ulysseus European University COIL, signed by three European universities: Seville, Košice and Montenegro. Add it to your CV and LinkedIn.',
    items: [
      {icon: 'globe', title: 'International, from home', text: 'Eight weeks working with students from Spain, Slovakia and Montenegro, without travelling.'},
      {icon: 'portfolio', title: 'A real project for your portfolio', text: 'Real European data and a dashboard you can show to employers. Final projects are published in the Projects section.'},
      {icon: 'skills', title: 'Skills employers ask for', text: 'Data analysis with Power BI, Gretl, Python or R, dashboards, international teamwork and presenting in English.'},
      {icon: 'thesis', title: 'A head start for your thesis', text: 'Develop your COIL project further in your bachelor\'s thesis (TFG), in agreement with your supervisor.'},
      {icon: 'internship', title: 'A step towards internships abroad', text: 'An international project and contacts in three countries strengthen applications such as Erasmus+ traineeships.'},
      {icon: 'network', title: 'Your Ulysseus network', text: 'Meet students and teachers from other Ulysseus universities: a first step towards an exchange.'},
    ],
  },

  // Example projects: ideas that work with the COIL dataset (teams may propose their own).
  // image: photo in site/img/projects (800x500); credit: author, licence and Wikimedia Commons page.
  examples: [
    {title: 'Education and youth unemployment', image: 'img/projects/education.jpg', credit: {author: 'Tungsten', license: 'Public domain', url: 'https://commons.wikimedia.org/wiki/File:Mathematics_lecture_at_the_Helsinki_University_of_Technology.jpg'},
      question: 'Do countries with more young people in higher education have lower youth unemployment?',
      indicators: ['SL.UEM.1524.ZS', 'SE.TER.ENRR', 'NY.GDP.PCAP.PP.KD'], methods: 'Regression on the country panel; compare Spain, Slovakia and Montenegro with the European pattern.'},
    {title: 'The digital divide in Europe', image: 'img/projects/digital.jpg', credit: {author: 'Shixart1985', license: 'CC BY 2.0', url: 'https://commons.wikimedia.org/wiki/File:Man_working_on_laptop_while_enjoying_a_cold_beverage_in_a_cozy_cafe_setting.jpg'},
      question: 'Which European countries are digital leaders and which are lagging behind, and does it depend on income?',
      indicators: ['IT.NET.USER.ZS', 'IT.NET.BBND.P2', 'NY.GDP.PCAP.PP.KD'], methods: 'Correlation, then clustering of countries by their digital profile.'},
    {title: 'Ageing and public spending', image: 'img/projects/ageing.jpg', credit: {author: 'Jules Verne Times Two', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Elderly_women_walking_past_a_roasted_chestnuts_vendor,_Pra%C3%A7a_de_Londres,_Lisbon,_Portugal_julesvernex2.jpg'},
      question: 'Do older societies spend more on health, and do they have more public debt?',
      indicators: ['SP.POP.65UP.TO.ZS', 'SH.XPD.CHEX.GD.ZS', 'GGXWDG_NGDP'], methods: 'Regression with time trends; discuss differences in welfare systems.'},
    {title: 'Women in the labour market', image: 'img/projects/women.jpg', credit: {author: 'Smithsonian Institution', license: 'Public domain', url: 'https://commons.wikimedia.org/wiki/File:Barbara_McClintock_(1902-1992)_shown_in_her_laboratory_in_1947.jpg'},
      question: 'Is higher female participation in the labour market linked to fertility and income across Europe?',
      indicators: ['SL.TLF.CACT.FE.ZS', 'SP.DYN.TFRT.IN', 'NY.GDP.PCAP.PP.KD'], methods: 'Regression and classification of countries into high and low participation groups.'},
    {title: 'The green transition', image: 'img/projects/green.jpg', credit: {author: 'Cgoodwin', license: 'CC BY 3.0', url: 'https://commons.wikimedia.org/wiki/File:Wind_farm_Spain.JPG'},
      question: 'Are richer countries greener? Renewable energy and income in Europe.',
      indicators: ['EG.FEC.RNEW.ZS', 'NY.GDP.PCAP.PP.KD', 'EN.GHG.CO2.PC.CE.AR5'], methods: 'Regression and clustering. Note: there are no CO2 data for Montenegro, so explain how you deal with it.'},
    {title: 'Inequality and the structure of the economy', image: 'img/projects/inequality.jpg', credit: {author: 'ZheerGout', license: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Vue_de_plusieurs_tours_%C3%A0_La_D%C3%A9fense.jpg'},
      question: 'Are economies with a larger service sector more or less unequal?',
      indicators: ['SI.POV.GINI', 'NV.SRV.TOTL.ZS', 'NY.GDP.MKTP.KD.ZG'], methods: 'PCA to summarise the economic structure, then clustering.'},
  ],

  // Template files shown in the Submit section (the Word file is built by presentaciones/construir_plantilla.js)
  templateFiles: [
    {title: 'Word template for deliverable 1, the report of deliverable 2 and your final reflection. Keep only the part of your deliverable, replace the grey text and save it as PDF.', files: [['Word', 'docs/COIL_deliverable_template.docx']]},
    {title: 'PowerPoint template for your final video presentation (week 8): up to 10 slides, with your dashboard.', files: [['PowerPoint', 'docs/slides/COIL_student_templates.pptx'], ['PDF', 'docs/slides/COIL_student_templates.pdf']]},
  ],

  // Contents of the Word template (charter, topic proposal and data dictionary)
  templates: [
    {title: 'Template: topic proposal (week 2)', items: ['Team name and members (name, university).', 'Research question (one sentence, ending with a question mark).',
      'Why it matters for Spain, Slovakia and Montenegro (3–4 sentences).', 'Indicators: name and code of 3–6 indicators from the COIL dataset.',
      'Countries and years you will use.', 'Methods you expect to use.', 'Possible problems (missing data, comparability) and how you will handle them.']},
    {title: 'Template: team charter (week 2)', items: ['Our goal as a team.', 'Roles for the first weeks (coordinator, data lead, analyst, visualisation lead, editor) and when we will rotate them.',
      'Communication channel and maximum answer time.', 'Weekly meeting day and time (CET).', 'How we take decisions.', 'What we do if a member does not contribute or misses a deadline.']},
    {title: 'Template: data dictionary (week 3)', items: ['One row per variable with these columns: variable name · indicator code · definition · unit · source · years covered · missing values and how they were handled.']},
  ],

  // Student guide: one block per topic. text = paragraphs; items = bullet points (both optional).
  guide: [
    {title: 'What is this COIL and what will you do?',
      text: ['A COIL (Collaborative Online International Learning) connects your course with courses at two partner universities of the Ulysseus alliance. For eight weeks you will work online in an international team with students from Seville, Košice and Podgorica.',
        'Together you will choose a socio-economic question, analyse real data from European countries with the methods of your course (Econometrics or Advanced Data Analysis and Visualization), build a dashboard and present your results in a short team video. The COIL is part of your own course: you receive credits and are graded by your home university.']},
    {title: 'Before you start: checklist',
      items: ['Read this guide and the schedule.',
        'Make sure you can use the tool of your course: Power BI, Gretl, Python or R.',
        'Download the COIL dataset from the Data section and open it once.',
        'Bookmark this website: session links, submission links, data and materials are all here.',
        'Check that your camera and microphone work in Microsoft Teams (sessions are Teams meetings).']},
    {title: 'Working in an international team',
      text: ['Spain, Slovakia and Montenegro are in the same time zone (CET), so scheduling meetings is easy. Cultural and academic habits may differ, and that is part of the learning.'],
      items: ['Agree on one main communication channel and answer messages within 48 hours on working days.',
        'Meet online at least once a week and write down what was decided and who does what.',
        'Use English in all team communication, so that nobody is left out.',
        'Rotate roles every two or three weeks: coordinator, data lead, analyst, visualisation lead and editor.',
        'Write a team charter in week 2: goals, roles, deadlines, how you take decisions and what you do if someone does not contribute.',
        'If a problem in the team cannot be solved within the team, tell your teacher early.']},
    {title: 'The project step by step',
      items: ['Weeks 1–2: get to know each other, form teams and choose a question that can be answered with data from several countries (deliverable 1).',
        'Weeks 3–4: prepare the data and explore it. Document every variable and every change you make.',
        'Weeks 5–6: describe your data and estimate a regression (or classification) model, and interpret the results in each national context (deliverable 2, due Thursday 3 December).',
        'Week 7: turn your results into a clear dashboard for a non-specialist audience, give feedback to another team and rehearse.',
        'Week 8: record a 10-minute team video presentation and write your final reflection (deliverable 3).']},
    {title: 'Using the data',
      items: ['Start from the COIL dataset; you may add other sources if you document them.',
        'Always cite the source of each indicator (World Bank, IMF, Eurostat…).',
        'Some indicators have gaps, especially for Montenegro. Do not fill them in silently: either leave them out or explain clearly what you did.',
        'Check units and years before comparing countries.',
        'Correlation is not causation: be careful with your conclusions.']},
    {title: 'Deliverables and assessment',
      text: ['There are three deliverables: in week 2, week 6 and week 8 (see the Submit section and the schedule). Each university grades its own students.',
        'The COIL gives you additional points on top of your course grade: up to 1 extra point (out of 10) at the University of Seville, and up to 20 extra points (out of 100) at the Technical University of Košice and the University of Montenegro. The extra points are awarded to students who present their part in the team video presentation (week 8).'],
      items: ['Each deliverable is due on Sunday at 23:59 CET of its week and is uploaded in the Submit section of this website. Exception: deliverable 2 is due on Thursday 3 December.',
        'If you cannot meet a deadline, tell your team and your teacher before the deadline, not after.',
        'Final dashboard: an interactive link, or a PDF or screenshots if Power BI publishing is not allowed in your university account.',
        'The final team projects will be shown in the Projects section of this website (team name and topic only, no personal data).']},
    {title: 'Reflection',
      text: ['At the end of the COIL you will write a short individual reflection (part of deliverable 3). Keep some notes along the way. Some questions to guide you:'],
      items: ['What did you expect from working with students from other countries, and what actually happened?',
        'How did cultural or institutional differences change the way your team read the data?',
        'What would you do differently in an international team next time?',
        'Which skill (technical or personal) improved the most?']},
    {title: 'Academic integrity and AI tools',
      text: ['AI tools (ChatGPT, Copilot, Claude, Gemini…) are allowed in this COIL, on two conditions: you declare how you used them, and you review everything they produce.'],
      items: ["Your work must be your own and your team's. Cite all sources, data and code you reuse.",
        'Declare your use of AI in every deliverable: add a short note saying which tool you used, for what (e.g. debugging code, improving the English, suggesting chart types) and how you checked the result.',
        'You are responsible for the result: check the code, the numbers and the text that an AI tool gives you before you submit them. AI tools make mistakes and can invent data or references.',
        'Never present AI output as data: all figures must come from the COIL dataset or from a source you cite.',
        'Every team member must be able to explain the analysis and the results.']},
    {title: 'Questions and contact',
      text: ['For anything about grades, deadlines or your course, contact your teacher at your home university (see the Team section). For questions about the joint activities or the dataset, any teacher of the COIL can help you.']},
  ],

  // Final student team projects from the 2026 edition (team name, verified results and visuals; no personal data).
  projects: [
    {
      badge: 'Team 1 · MoSeKo',
      universities: ['University of Seville', 'Technical University of Košice', 'University of Montenegro'],
      title: 'Renewable energy, electricity prices and heating hardship',
      kpi: '−1.27 pp / $10k GDP',
      scope: '31 countries · 2011–2021',
      question: 'How is GDP per capita associated with renewable energy use across European countries?',
      finding: 'Higher GDP per capita was associated with a lower renewable share (−1.27 pp per $10,000), while renewables grew steadily (+0.70 pp/year). Montenegro had the lowest electricity price yet the highest heating hardship (18.0%), showing prices alone do not explain energy poverty.',
      chips: ['Gretl', 'Pooled OLS', 'Power BI', 'World Bank', 'Eurostat'],
      visual: {
        type: 'bars',
        caption: 'Unable to keep home warm (2021, %)',
        max: 22,
        items: [
          {label: 'Montenegro', value: 18.0, text: '18.0%', color: 'MNE'},
          {label: 'Spain', value: 14.2, text: '14.2%', color: 'ESP'},
          {label: 'Slovakia', value: 5.8, text: '5.8%', color: 'SVK'},
        ],
      },
    },
    {
      badge: 'Team 2 · Global Analyzers',
      universities: ['University of Montenegro'],
      title: 'Economic catch-up of Slovakia and Montenegro relative to Spain',
      kpi: 'R² = 0.94',
      scope: '32 countries · 2010–2025',
      question: 'How are GDP growth and unemployment associated with the pace of catch-up relative to Spain?',
      finding: 'Both Slovakia (+12.8 pp) and Montenegro (+13.0 pp) narrowed their income gap with Spain. Relative GDP growth strongly tracked annual catch-up (+0.68 pp per 1 pp growth gap), while labour-market disparities persisted.',
      chips: ['Pooled OLS', 'HC3 SE', 'World Bank WDI'],
      visual: {
        type: 'bars',
        caption: 'Income catch-up vs. Spain (2010–2025, pp)',
        max: 16,
        items: [
          {label: 'Montenegro', value: 13.0, text: '+13.0 pp', color: 'MNE'},
          {label: 'Slovakia', value: 12.8, text: '+12.8 pp', color: 'SVK'},
        ],
        footnote: '2025 unemployment: MNE 13.6% · ESP 10.4% · SVK 5.4%',
      },
    },
    {
      badge: 'Team 3 · Analytical Staff',
      universities: ['University of Seville', 'Technical University of Košice', 'University of Montenegro'],
      title: 'Public education spending and youth unemployment',
      kpi: '+10% GDP ≈ −3.9 pp',
      scope: '30–32 countries · 2010–2022',
      question: 'Is higher public spending on education associated with lower youth unemployment in Europe?',
      finding: 'Across countries, higher spending correlates with lower youth unemployment, but once controlling for GDP and country fixed effects the within-country link disappears (−0.63 pp, p = 0.50). Youth unemployment tracks GDP per capita; Spain and Montenegro cluster together.',
      chips: ['Python', 'Panel FE', 'PCA & K-Means', 'World Bank'],
      visual: {
        type: 'bars',
        caption: 'Avg. youth unemployment (2010–2022, %)',
        max: 50,
        items: [
          {label: 'Spain', value: 42.3, text: '42.3%', color: 'ESP'},
          {label: 'Montenegro', value: 35.4, text: '35.4%', color: 'MNE'},
          {label: 'Slovakia', value: 24.7, text: '24.7%', color: 'SVK'},
        ],
      },
    },
    {
      badge: 'Team 4 · Team Brainstorm',
      universities: ['University of Seville', 'Technical University of Košice', 'University of Montenegro'],
      title: 'Well-being, fairness and financial strain in Europe',
      kpi: '4 Models · ESS R11',
      scope: 'ESS Round 11 · Microdata',
      question: 'How are health, income sufficiency, workplace fairness and safety linked to life satisfaction?',
      finding: 'Using European Social Survey (ESS Round 11) microdata, four country-specific regression models and dashboards showed how survey weights, economic security and perceived fairness shape life satisfaction differently in Spain, Slovakia and Montenegro.',
      chips: ['R & RStudio', 'Weighted OLS', 'Gretl', 'Power BI', 'ESS Round 11'],
      visual: {
        type: 'pillars',
        caption: 'Four ESS Round 11 analytical dashboards',
        items: [
          {title: 'Health & Care', sub: 'Weighted OLS · AIC'},
          {title: 'Education & Income', sub: 'Perceived strain'},
          {title: 'Gender Fairness', sub: 'Workplace OLS / HC3'},
          {title: 'Safety & Economy', sub: 'Country OLS models'},
        ],
      },
    },
    {
      badge: 'Team 5 · La Mafia MonteSpania',
      universities: ['University of Seville', 'University of Montenegro'],
      title: 'Population ageing, unemployment and public debt',
      kpi: '+0.94 pp debt / unemp.',
      scope: '32 countries · 2010–2022',
      question: 'How do unemployment, brain-drain proxies and population ageing associate with public debt?',
      finding: 'Spain averaged 97.7% debt-to-GDP compared with Montenegro (68.8%) and Slovakia (51.7%). Unemployment showed a consistent positive association with debt, while PCA and K-Means placed Spain in the high-debt southern cluster and Slovakia/Montenegro with higher-joblessness peers.',
      chips: ['Pooled OLS', 'HC3 SE', 'PCA & K-Means', 'World Bank', 'IMF'],
      visual: {
        type: 'bars',
        caption: 'Avg. gross public debt (2010–2022, % GDP)',
        max: 110,
        refLine: {value: 68.9, label: 'EU-27 68.9%'},
        items: [
          {label: 'Spain', value: 97.7, text: '97.7%', color: 'ESP'},
          {label: 'Montenegro', value: 68.8, text: '68.8%', color: 'MNE'},
          {label: 'Slovakia', value: 51.7, text: '51.7%', color: 'SVK'},
        ],
      },
    },
    {
      badge: 'Team 6 · I Migliori',
      universities: ['University of Seville', 'University of Montenegro'],
      title: 'Tertiary enrolment and youth unemployment',
      kpi: 'Within R² = 63.7%',
      scope: '32 countries · 2010–2024',
      question: 'Is higher tertiary enrolment associated with lower youth unemployment across Europe?',
      finding: 'Higher tertiary enrolment did not significantly reduce youth unemployment in country fixed-effects models (p = 0.74). Economic growth (log GDP per capita, p < 0.01) and national labour-market institutions were the main drivers.',
      chips: ['Gretl', 'Panel FE', 'Hausman test', 'World Bank'],
      visual: {
        type: 'pairs',
        caption: 'Tertiary enrolment vs. youth unemployment (%)',
        max: 100,
        items: [
          {label: 'Spain', a: 89.1, b: 40.4, color: 'ESP'},
          {label: 'Montenegro', a: 59.0, b: 33.8, color: 'MNE'},
          {label: 'Slovakia', a: 52.6, b: 24.0, color: 'SVK'},
        ],
      },
    },
    {
      badge: 'Team 7 · R² Thinkers',
      universities: ['University of Seville', 'University of Montenegro'],
      title: 'Rising incomes vs. housing affordability',
      kpi: '~+40% since 2015',
      scope: '27 countries · 2010–2025',
      question: 'Are Europeans becoming richer but less able to afford a home?',
      finding: 'Real incomes grew since 2010, but since 2015 real house prices surged ~40% in Spain (+42.5%), Slovakia (+37.5%) and Montenegro (+42.6%), outpacing incomes. Overburden rates fell for incumbent homeowners, revealing a sharp generational divide for new buyers.',
      chips: ['R', 'Fixed Effects', 'PCA & K-Means', 'Eurostat', 'MONSTAT'],
      visual: {
        type: 'bars',
        caption: 'Real house price growth since 2015 (%)',
        max: 50,
        items: [
          {label: 'Montenegro', value: 42.6, text: '+42.6%', color: 'MNE'},
          {label: 'Spain', value: 42.5, text: '+42.5%', color: 'ESP'},
          {label: 'Slovakia', value: 37.5, text: '+37.5%', color: 'SVK'},
        ],
      },
    },
  ],

  // Verbatim student reflections from Deliverable 3 (first name only, two per partner university).
  testimonials: [
    {
      name: 'Sofía',
      quote: 'Collaborating across the University of Seville and the University of Montenegro was also a valuable exercise in cross-cultural teamwork. Coordinating definitions early on, dividing the data cleaning, PCA, and R visualizations, and comparing Spain’s post-2008 stagnation with Montenegro’s post-2022 surge enriched our analysis far beyond what any single national case could show.',
      university: 'University of Seville',
      country: 'Spain',
    },
    {
      name: 'Pavlo',
      quote: 'Taking part in COIL was my first experience of working on a project in an international team, and I really enjoyed it. I found it an interesting and useful experience, both for data analysis and for teamwork.',
      university: 'Technical University of Košice',
      country: 'Slovakia',
    },
    {
      name: 'Vladana',
      quote: 'They told me how Spanish homes lost about a third of their real value after the 2008 crisis, a crisis my country experienced very differently. Their stories made our numbers feel human, and I hope mine did the same for them.',
      university: 'University of Montenegro',
      country: 'Montenegro',
    },
    {
      name: 'Elena',
      quote: 'Cultural and institutional differences played a key role when we interpreted our data. Looking at the descriptive numbers alone could be misleading without understanding the local context of each country.',
      university: 'University of Seville',
      country: 'Spain',
    },
    {
      name: 'Anna',
      quote: 'Overall, COIL strengthened my analytical confidence and showed me how quantitative research can connect different disciplines, countries and perspectives.',
      university: 'Technical University of Košice',
      country: 'Slovakia',
    },
    {
      name: 'Milica',
      quote: 'Joining the Ulysseus COIL project was one of the nicest parts of my semester because it gave me a chance to step out of my usual routine and see how working with students from other countries feels in real life.',
      university: 'University of Montenegro',
      country: 'Montenegro',
    },
  ],

  // Frequently asked questions, in groups: {group, icon, intro, items: [{q, a}]}. icon: start, team, video, check, help. Keep the answers consistent with the rest of this file.
  faq: [
    {group: 'Getting started', icon: 'start', intro: 'What you need before you start: skills, course, tools and English.', items: [
      {q: 'Do I need to know how to code?',
        a: 'No. Everything in the COIL can be done with menus in Power BI or Gretl. Python and R are optional, for students whose course already uses them. The methods module (Resources) shows the menus first for every method, and the code only as an extra.'},
      {q: 'Which course is the COIL part of?',
        a: 'Econometrics or Advanced Data Analysis and Visualization, depending on your university and degree. The COIL is part of that course: you receive its credits and you are graded by your home teacher.'},
      {q: 'Which tool should I use?',
        a: 'The one you use in your course: Python, R, Gretl or Power BI. Students in the same team can use different tools, but agree on one for the final notebook and the dashboard.'},
      {q: 'Is my English good enough?',
        a: 'English is the working language of the COIL, but you do not need perfect English: clear and simple is enough. You may use AI tools to improve your English if you declare it.'},
    ]},
    {group: 'Teams and topics', icon: 'team', intro: 'How teams are formed, how to choose your question and how to work together.', items: [
      {q: 'Who decides the teams?',
        a: 'The teachers, so that every team has students from the three universities. Your home teacher tells you your team and your kick-off slot before the first session (week 1).'},
      {q: 'Can we choose our own topic?',
        a: 'Yes. You can take one of the project ideas (Projects section), adapt it, or propose your own question in deliverable 1, as long as it can be answered with data from several countries.'},
      {q: 'Can we use data that are not in the COIL dataset?',
        a: 'Yes, if you cite the source and describe every variable in your data dictionary (code, unit, source and years).'},
      {q: 'What if a team member does not contribute?',
        a: 'Your team charter says what you do in that case. Apply it, and if the problem continues, tell your home teacher early.'},
      {q: 'We are in different countries. What about time zones?',
        a: 'Spain, Slovakia and Montenegro are all in the same time zone (CET), so meetings are easy to schedule.'},
    ]},
    {group: 'Joint sessions', icon: 'video', intro: 'The four online sessions: slots, attendance, links and recordings.', items: [
      {q: 'Why do some sessions have two slots?',
        a: 'So that every student can attend despite the different timetables of the three universities. The two slots are at different times, and have the same content. Your team attends one slot together, because part of every session is work in team break-out rooms. The feedback session and the regression workshop are one session for all teams.'},
      {q: 'Are the joint sessions compulsory?',
        a: 'They are strongly recommended. If you cannot attend one, tell your home teacher and your team in advance. The final presentation is not a session: it is a team video (week 8), and appearing in it is required to receive the extra points.'},
      {q: 'I cannot attend a session. Will I miss it?',
        a: 'No. One slot of every session is recorded and the recording and the slides are published in the Sessions section of this website, usually within two days. Watch it before your next team meeting. Break-out rooms are not recorded, so ask your team what they agreed.'},
      {q: 'Where do I find the session links?',
        a: 'On this website: Sessions section and Home page. Before the dates are fixed you will find a vote on the dates and times there. Each session has two links, one per slot. You do not need an account of another university to join.'},
    ]},
    {group: 'Deliverables and grades', icon: 'check', intro: 'How and when to submit, grades, extra points and the certificate.', items: [
      {q: 'How and when do we submit?',
        a: 'In the Submit section of this website, with the button of each deliverable. Each deliverable is due on Sunday at 23:59 CET of its week (week 2 and week 8), except deliverable 2, which is due on Thursday 3 December.'},
      {q: 'What if we cannot meet a deadline?',
        a: 'Tell your team and your home teacher before the deadline, not after.'},
      {q: 'Power BI does not let me publish my dashboard. What now?',
        a: 'Submit a PDF export or screenshots, an interactive HTML file made with Python or R, or the Gretl charts in one PDF. Any of these is fine (see Resources).'},
      {q: 'Who grades me?',
        a: 'Your teacher at your home university, following the rules of your own course.'},
      {q: 'How do I get the extra points and the certificate?',
        a: 'The extra points (+1 out of 10 at the University of Seville; +20 out of 100 at the Technical University of Košice and the University of Montenegro) go to students who present their part in the team video presentation (week 8). You also receive a certificate of participation signed by the three universities.'},
    ]},
    {group: 'AI tools and help', icon: 'help', intro: 'Using AI tools, and where to ask anything else.', items: [
      {q: 'Can I use ChatGPT or other AI tools?',
        a: 'Yes, on two conditions: you declare in every deliverable which tool you used and for what, and you check everything it produces. All figures must come from the data, never from the AI.'},
      {q: 'I have another question.',
        a: 'Ask your home teacher (see Team). For the joint activities or the dataset, any teacher of the COIL can help you.'},
    ]},
  ],

  // Course materials, built with presentaciones/construir.js (slides) and presentaciones/codigo (code).
  // files: [label, path]; the first file is the main one.
  materials: [
    {group: 'Joint sessions', items: [
      {title: 'Kick-off (week 1)', files: [['PDF', 'docs/slides/COIL_1_kickoff.pdf'], ['PowerPoint', 'docs/slides/COIL_1_kickoff.pptx']]},
      {title: 'Feedback on deliverable 1 (week 3)', files: [['PDF', 'docs/slides/COIL_2_feedback_deliverable1.pdf'], ['PowerPoint', 'docs/slides/COIL_2_feedback_deliverable1.pptx']]},
      {title: 'Data workshop: loading the data in Gretl, Power BI, Python and R', files: [['PDF', 'docs/slides/COIL_2_data_workshop.pdf'], ['PowerPoint', 'docs/slides/COIL_2_data_workshop.pptx']]},
      {title: 'Regression workshop in R (week 5), by Alena Mojsejová: health spending and life expectancy in 2023. Put the script next to COIL_dataset.xlsx', files: [['R', 'docs/code/COIL_Regression_2023_Complete.R']]},
    ]},
    {group: 'Methods module (study material)', items: [
      {title: 'Descriptive statistics, correlation, regression, panel data, classification, PCA, clustering and missing values, with COIL data. Menus first; code optional.',
        files: [['PDF', 'docs/slides/COIL_methods_module.pdf'], ['PowerPoint', 'docs/slides/COIL_methods_module.pptx']]},
      {title: 'Code that reproduces every number in the module (put it next to coil_indicators_gretl.csv)',
        files: [['Python', 'docs/code/methods.py'], ['R', 'docs/code/methods.R'], ['Gretl', 'docs/code/methods.inp']]},
    ]},
    {group: 'Templates for your deliverables', items: [
      {title: 'Word template: deliverable 1, the report of deliverable 2 and your final reflection', files: [['Word', 'docs/COIL_deliverable_template.docx']]},
      {title: 'PowerPoint template for your final video presentation (week 8), up to 10 slides', files: [['PowerPoint', 'docs/slides/COIL_student_templates.pptx'], ['PDF', 'docs/slides/COIL_student_templates.pdf']]},
    ]},
  ],

  resources: [
    {title: 'Ulysseus COIL Handbook: A Practical Guide for Educators',
      url: 'https://ulysseus.eu/wp-content/uploads/2025/02/Ulysseus-COIL-Handbook-for-teachers-1.pdf'},
    {title: 'World Bank Open Data (source of most indicators)', url: 'https://data.worldbank.org'},
    {title: 'IMF DataMapper (government debt)', url: 'https://www.imf.org/external/datamapper'},
    {title: 'Eurostat database (more European indicators)', url: 'https://ec.europa.eu/eurostat/data/database'},
  ],
};
