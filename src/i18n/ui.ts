import { url } from '../lib/url';

export type Lang = 'pt' | 'en';

// Interface labels. The texts about the author are in src/data/perfil.ts.
export const ui = {
  pt: {
    htmlLang: 'pt-BR',
    principal: 'Principal',
    resultados: 'Resultados',
    projetos: 'Projetos',
    contato: 'Contato',
    som: 'Som',
    falar: 'Falar comigo',
    verProjetos: 'Ver projetos',
    mandarEmail: 'Mandar e-mail',
    tituloProjetos: 'Veja o trabalho funcionando',
    campos: { pergunta: 'Pergunta', resposta: 'Resposta', decisao: 'Decisão que apoia', dados: 'Dados' },
    explorar: 'Explorar o BI',
    novaAba: 'abre em nova aba',
    // Shown when the report is in another language than the page
    idiomaBi: '',
    celular: 'O painel foi feito para tela grande. No celular, vire a tela.',
    ferramentas: 'Minhas ferramentas',
    // Link to the other language
    outra: { lang: 'en', sigla: 'EN', nome: 'English version' },
  },
  en: {
    htmlLang: 'en',
    principal: 'Main',
    resultados: 'Results',
    projetos: 'Projects',
    contato: 'Contact',
    som: 'Sound',
    falar: 'Get in touch',
    verProjetos: 'See projects',
    mandarEmail: 'Send an email',
    tituloProjetos: 'See the work running',
    campos: { pergunta: 'Question', resposta: 'Answer', decisao: 'Decision it supports', dados: 'Data' },
    explorar: 'Explore the report',
    novaAba: 'opens in a new tab',
    idiomaBi: 'The report is in Portuguese.',
    celular: 'It was made for a large screen. On a phone, rotate it.',
    ferramentas: 'My tools',
    outra: { lang: 'pt', sigla: 'PT', nome: 'Versão em português' },
  },
} as const;

export const home = (lang: Lang) => url(lang === 'en' ? 'en/' : '');
