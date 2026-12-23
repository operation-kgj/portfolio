// Everything the site says about the author lives here, in both languages.
// Results come from confidential work, so they use proportions and generic words only.
export const nome = 'Klisman Gonçalves';
export const email = 'klismancontato@gmail.com';
export const linkedin = 'https://www.linkedin.com/in/klismangoncalves';
export const ferramentas = ['Python', 'Django', 'NumPy', 'pandas', 'SQL', 'BigQuery', 'Power BI'];

export const perfil = {
  pt: {
    // Search results and link previews
    tituloPagina: 'Klisman Gonçalves · Análise de dados e BI',
    descricao:
      'Analista de dados em São Paulo: Python, SQL, BigQuery e Power BI em agronegócio, commodities e logística. Problemas que já resolvi e BIs abertos para explorar.',
    cargo: 'Analista de dados',
    setores: ['Agronegócio', 'Commodities', 'Logística', 'Serviços financeiros'],

    titulo: 'Dados que aguentam a pergunta difícil.',
    lead: 'Transformo dados em inteligência estratégica, desenvolvendo produtos e soluções analíticas que revelam oportunidades, respondem a desafios complexos e geram valor real para os negócios.',

    base: {
      titulo: '37x mais rotas prontas para previsão.',
      texto: 'Estruturo, exploro e limpo os dados que alimentam os modelos. A estatística separa o ruído do sinal, e a ciência de dados recebe uma base em que pode confiar.',
      antes: 'Antes',
      hoje: 'Hoje',
      grafico: 'Antes, 1 bloco de rotas. Hoje, 37 blocos.',
    },

    casos: {
      titulo: 'Problemas que já resolvi',
      texto: 'Atuo nos dados por trás de análises que chegam a mais de 30 clientes estratégicos.',
      colunas: ['O problema', 'O que fiz', 'O que mudou'],
      lista: [
        ['O time não sabia qual cliente precisava de ação hoje.', 'Reuni painéis separados e consultas avulsas em um painel só, feito em Python e Django.', 'Fila do dia pronta, em produção'],
        ['A previsão de preço cobria poucas rotas.', 'Validei o modelo criado pela ciência de dados e o levei até a tela de quem decide.', 'De dezenas para milhares de rotas'],
        ['Um cálculo lento travava o crescimento do produto.', 'Participei da construção da nova versão em NumPy, conferida contra a antiga.', '30x mais rápido, mesmo resultado'],
        ['Poucos lançamentos fora de escala distorciam os números da liderança.', 'Auditei os painéis e defini uma regra de quarentena para o que foge do padrão.', 'Só entra na conta o que foi conferido'],
        ['O Comercial não sabia quem procurar, nem quando.', 'Estudei a sazonalidade de cada empresa e entreguei uma lista por prioridade.', 'Aviso semanas antes do pico de faturamento'],
      ],
      aviso: 'Trabalho com dados confidenciais, por isso só proporções e termos gerais.',
    },

    esteSite: 'Este site foi feito com Astro, TypeScript e Canvas, e publicado com GitHub Actions.',
    sobre: [
      ['Onde já atuei', 'Agronegócio, commodities, logística e serviços financeiros'],
      ['Formação', 'MBA em Gestão de Negócios, USP/ESALQ'],
      ['Estudando agora', 'Métodos de predição em ciência de dados'],
    ],

    // faz: true = everyday work, false = still studying
    processo: {
      titulo: 'Como eu trabalho',
      passos: [
        { faz: true, titulo: 'Preparação dos dados', texto: 'Estruturo, limpo e confiro contra a origem.' },
        { faz: true, titulo: 'Análise exploratória', texto: 'Testo a premissa antes de construir em cima dela.' },
        { faz: false, titulo: 'Escolha do modelo', texto: 'Estudo regressão e classificação, e quando cada uma serve.' },
        { faz: false, titulo: 'Ajuste do modelo', texto: 'Entrego a base limpa para a ciência de dados ajustar.' },
        { faz: true, titulo: 'Validação', texto: 'Testo e retesto o resultado contra a origem e o negócio.' },
      ],
      volta: 'O que a validação mostra volta para a preparação',
      faz: 'Faço no dia a dia',
      estuda: 'Em estudo, com apoio à ciência de dados',
    },
    crenca: 'Um dado que só confirma o que eu já pensava merece desconfiança.',

    contato: {
      titulo: 'Qual decisão você precisa tomar?',
      texto: 'Conte o problema. Eu respondo por e\u2011mail ou pelo LinkedIn.',
    },
  },
  en: {
    tituloPagina: 'Klisman Gonçalves · Data Analytics and BI',
    descricao:
      'Data analyst in São Paulo: Python, SQL, BigQuery and Power BI in agribusiness, commodities and logistics. Problems I have solved and live reports to explore.',
    cargo: 'Data analyst',
    setores: ['Agribusiness', 'Commodities', 'Logistics', 'Financial services'],

    titulo: 'Data that stands up to the hard question.',
    lead: 'I turn data into strategic intelligence, building analytical products and solutions that reveal opportunities, answer complex challenges and create real value for the business.',

    base: {
      titulo: '37x more routes ready for forecasting.',
      texto: 'I structure, explore and clean the data that feeds the models. Statistics separates noise from signal, and data science gets a base it can trust.',
      antes: 'Before',
      hoje: 'Today',
      grafico: 'Before, 1 block of routes. Today, 37 blocks.',
    },

    casos: {
      titulo: 'Problems I have solved',
      texto: 'I work on the data behind analyses that reach more than 30 strategic clients.',
      colunas: ['The problem', 'What I did', 'What changed'],
      lista: [
        ['The team did not know which client needed action today.', 'I brought separate dashboards and one-off queries into a single panel, built in Python and Django.', 'Daily queue ready, in production'],
        ['The price forecast covered few routes.', 'I validated the model created by data science and took it to the screen where decisions are made.', 'From dozens to thousands of routes'],
        ['A slow calculation was holding back product growth.', 'I took part in building the new NumPy version, checked against the old one.', '30x faster, same result'],
        ['A few out-of-scale entries were distorting the numbers leadership used.', 'I audited the dashboards and defined a quarantine rule for anything outside the pattern.', 'Only checked data enters the totals'],
        ['Sales did not know who to contact, or when.', 'I studied the seasonality of each company and delivered a list ranked by priority.', 'Notice weeks before the billing peak'],
      ],
      aviso: 'I work with confidential data, so this page uses only proportions and general terms.',
    },

    esteSite: 'This site was built with Astro, TypeScript and Canvas, and deployed with GitHub Actions.',
    sobre: [
      ['Where I have worked', 'Agribusiness, commodities, logistics and financial services'],
      ['Education', 'MBA in Business Management, USP/ESALQ'],
      ['Studying now', 'Prediction methods in data science'],
    ],

    processo: {
      titulo: 'How I work',
      passos: [
        { faz: true, titulo: 'Data preparation', texto: 'I structure, clean and check against the source.' },
        { faz: true, titulo: 'Exploratory analysis', texto: 'I test the assumption before building on top of it.' },
        { faz: false, titulo: 'Model choice', texto: 'I study regression and classification, and when each one fits.' },
        { faz: false, titulo: 'Model fitting', texto: 'I hand over a clean base for data science to fit.' },
        { faz: true, titulo: 'Validation', texto: 'I test and retest the result against the source and the business.' },
      ],
      volta: 'What validation shows goes back into preparation',
      faz: 'I do this every day',
      estuda: 'Studying, while supporting data science',
    },
    crenca: 'Data that only confirms what I already thought deserves suspicion.',

    contato: {
      titulo: 'Which decision do you need to make?',
      texto: 'Tell me the problem. I reply by email or on LinkedIn.',
    },
  },
} as const;
