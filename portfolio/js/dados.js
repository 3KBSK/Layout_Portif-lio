// Conteúdo do portfólio. Pode ser gerado pelo botão Editar.
const DADOS_PADRAO = {
  "perfil": {
    "nome": "Seu Nome",
    "cargo": "Desenvolvedor Full-Stack",
    "status": "Disponível para novos projetos",
    "titulo": "Construo produtos digitais rápidos, escaláveis e fáceis de manter.",
    "bio": "Sou desenvolvedor Full-Stack em São Paulo e trabalho remoto. Crio interfaces rápidas, APIs bem estruturadas e código pronto para produção.",
    "email": "seu.email@exemplo.com",
    "github": "https://github.com",
    "linkedin": "https://linkedin.com"
  },
  "habilidades": [
    {
      "area": "Front-End",
      "itens": "React, Next.js, TypeScript, Tailwind CSS, acessibilidade e performance"
    },
    {
      "area": "Back-End",
      "itens": "Node.js, APIs REST e GraphQL, PostgreSQL, JWT/OAuth e testes automatizados"
    },
    {
      "area": "Cloud e DevOps",
      "itens": "Docker, GitHub Actions, Linux, Nginx, AWS e Vercel"
    },
    {
      "area": "Produto e fluxo",
      "itens": "Git, code review, design systems, Figma e documentação"
    }
  ],
  "projetos": [
    {
      "titulo": "PulseMetrics, analytics SaaS",
      "area": "Full-Stack",
      "ano": 2026,
      "imagem": "assets/img/saas.jpg",
      "resumo": "Painel multi-tenant de receita, retenção e métricas em tempo real, com exportação em CSV.",
      "desafio": "Substituir planilhas manuais por um painel confiável, com filtros por período sem travar a tela.",
      "solucao": "React com cache otimista, consultas agregadas no PostgreSQL e endpoints REST tipados.",
      "resultado": "Relatórios semanais que levavam horas passaram a sair em segundos.",
      "tags": [
        "TypeScript",
        "Next.js",
        "Node.js",
        "PostgreSQL"
      ],
      "demo": "https://example.com",
      "codigo": "https://github.com"
    },
    {
      "titulo": "Forma Store, e-commerce headless",
      "area": "Front-End",
      "ano": 2025,
      "imagem": "assets/img/ecommerce.jpg",
      "resumo": "Loja com busca instantânea, carrinho persistente, filtros e checkout em etapas.",
      "desafio": "Carregar rápido em 4G com um catálogo cheio de imagens e variações.",
      "solucao": "Renderização híbrida, carregamento sob demanda e design system acessível.",
      "resultado": "Experiência fluida no celular e no computador, pronta para receber um gateway de pagamento.",
      "tags": [
        "React",
        "TypeScript",
        "Zustand",
        "Stripe API"
      ],
      "demo": "https://example.com",
      "codigo": "https://github.com"
    },
    {
      "titulo": "NexusCore, API e microsserviços",
      "area": "Back-End",
      "ano": 2025,
      "imagem": "assets/img/api.jpg",
      "resumo": "API REST com autenticação JWT, limite de requisições, filas e logs estruturados.",
      "desafio": "Aguentar picos de webhooks sem processar o mesmo evento duas vezes.",
      "solucao": "Serviços em Docker, Redis, workers assíncronos e documentação OpenAPI.",
      "resultado": "Fim dos processamentos duplicados e entrada mais fácil de novos desenvolvedores.",
      "tags": [
        "Node.js",
        "Fastify",
        "Redis",
        "Docker"
      ],
      "demo": "https://example.com",
      "codigo": "https://github.com"
    },
    {
      "titulo": "FluxoApp, finanças no celular",
      "area": "Mobile",
      "ano": 2024,
      "imagem": "assets/img/mobile.jpg",
      "resumo": "App de controle de gastos e metas mensais que funciona sem internet.",
      "desafio": "Registrar gastos offline e sincronizar depois sem perder dados.",
      "solucao": "Banco local com fila de sincronização e biometria opcional.",
      "resultado": "Lançamento de despesa em poucos toques e relatórios mensais fáceis de ler.",
      "tags": [
        "React Native",
        "TypeScript",
        "SQLite"
      ],
      "demo": "https://example.com",
      "codigo": "https://github.com"
    }
  ],
  "experiencia": [
    {
      "cargo": "Desenvolvedor Full-Stack (exemplo)",
      "local": "Empresa de Tecnologia, 2024 até hoje",
      "descricao": "Desenvolvimento de funcionalidades de ponta a ponta em um produto web B2B: interface, APIs e deploys."
    },
    {
      "cargo": "Desenvolvedor Front-End (exemplo)",
      "local": "Agência Digital, 2022 a 2024",
      "descricao": "Landing pages, portais institucionais e painéis administrativos responsivos."
    }
  ]
};
