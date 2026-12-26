import type { NoturaCopy } from "./types";

export const ptBr: NoturaCopy = {
  ui: {
    skip: "Ir para o conteúdo",
    language: "Idioma",
    menu: "Notura",
    footer: "Páginas do Notura",
    nav: { how: "Como funciona", explore: "Ideias de refeições", plans: "Grátis e Premium", privacy: "Privacidade" },
    privacy: "Política de privacidade",
    terms: "Termos de uso",
    deleteAccount: "Excluir conta",
    studio: "Todos os apps da Sarper Studios",
    updated: "Última atualização: 26 de dezembro de 2026",
    contents: "Nesta página",
    tagline: "Contador de calorias e diário alimentar para Android.",
  },
  home: {
    meta: {
      title: "Notura: contador de calorias por foto e diário alimentar",
      description:
        "Fotografe o prato, descreva a refeição ou leia o código de barras. O Notura estima calorias, proteína, carboidratos e gordura. Em breve no Google Play.",
    },
    hero: {
      question: "O que você comeu?",
      lead: "O Notura é um contador de calorias e diário alimentar para Android, criado pela Sarper Studios. Fotografe o prato ou descreva-o com as suas palavras. A IA estima calorias, proteína, carboidratos e gordura; você confere o resultado e adiciona ao seu dia.",
      soon: "Em breve no Google Play",
      how: "Veja como funciona",
    },
    shots: {
      today: "Tela Hoje do Notura: calorias restantes, proteína, carboidratos e gordura e, abaixo, café da manhã e almoço com as fotos",
      explore: "Tela Explorar do Notura: uma ideia para o jantar com foto, calorias e proteína",
      progress: "Tela Progresso do Notura: calorias dos últimos sete dias e média diária",
      account: "Tela Conta do Notura, com Excluir conta no fim",
      note: "Telas do app com dados de exemplo. As imagens das refeições foram criadas com IA.",
    },
    ways: {
      heading: "Responda do jeito que for melhor.",
      intro: "Nem toda refeição é igual, então há mais de um jeito de anotar.",
      items: [
        { name: "Tire uma foto", text: "Fotografe o prato ou escolha uma imagem que você já tem. A IA reconhece os alimentos e estima as quantidades." },
        { name: "Conte com palavras", text: "“Uma tigela de aveia e uma banana” já basta. Escreva como você contaria a alguém." },
        { name: "Leia o código de barras", text: "Para produtos embalados. Os dados vêm do Open Food Facts, um banco de dados público." },
        { name: "Pesquise", text: "Encontre o alimento em português e escolha a porção." },
        { name: "Escolha entre os seus", text: "Favoritos, refeições recentes e o que você come sempre ficam a um toque." },
        { name: "Digite os valores", text: "Está com o rótulo na mão? Informe os números você mesmo." },
      ],
      after: "Com foto e texto, você vê o resultado primeiro. Mude uma quantidade ou tire um alimento e depois adicione ao seu dia.",
    },
    explore: {
      heading: "O que posso comer agora?",
      intro: "O Explorar sugere refeições que cabem no que resta do seu dia. Ele começa pela comida de onde você mora e tem mais de 300 refeições, cada uma com calorias e proteína.",
      more: "Quer algo mais pessoal? Peça ideias à IA com base no que ainda falta hoje.",
      protein: (grams) => `${grams} g de proteína`,
      note: "Os valores são de uma porção padrão no app. As imagens das refeições foram criadas com IA.",
    },
    progress: {
      heading: "Veja como foi a sua semana.",
      intro: "As visões por dia, semana e mês colocam seus registros ao lado das metas. Um dia sem registro fica vazio: nunca conta como zero.",
      items: [
        { name: "Água e peso", text: "Anote os dois no mesmo lugar e acompanhe a tendência." },
        { name: "Lembretes", text: "Para as refeições, a água ou a balança, nos dias e horários que você escolher." },
        { name: "Relatório em PDF", text: "Transforme um período em um documento para guardar ou mostrar ao seu nutricionista." },
      ],
    },
    estimate: {
      heading: "Estimativa é estimativa.",
      body: [
        "Uma foto não mostra quanto óleo foi para a frigideira. A IA pode errar o alimento, a porção ou as calorias, então confira o resultado antes de salvar.",
        "O Notura é um diário, não um médico, e não dá orientação médica. Se você tem um problema de saúde, está grávida ou já teve um transtorno alimentar, fale antes com seu médico ou nutricionista.",
      ],
    },
    plans: {
      heading: "Grátis, com Premium se você quiser mais.",
      intro: "Diário, água, peso, lembretes e ideias de refeições são grátis.",
      feature: "Recurso",
      free: "Grátis",
      premium: "Premium",
      rows: [
        { feature: "Refeições, água, peso e lembretes", free: "yes", premium: "yes" },
        { feature: "Ideias de refeições no Explorar", free: "yes", premium: "yes" },
        { feature: "Usos da IA", free: "15 por dia, 100 por mês", premium: "30 por dia, 500 por mês" },
        { feature: "Relatórios em PDF", free: "2 por mês, de 7 dias", premium: "De 1 a 60 dias, sem limite mensal" },
        { feature: "Diário alimentar no relatório", free: "no", premium: "yes" },
        { feature: "Avaliação de um período com IA", free: "no", premium: "yes" },
      ],
      included: "Incluído",
      notIncluded: "Não incluído",
      notes: [
        "Foto, texto, ideias da IA e comentários sobre refeições usam o mesmo limite.",
        "O Premium é uma assinatura mensal ou anual. O preço muda conforme o país; o Google Play mostra o seu antes da compra.",
      ],
    },
    data: {
      heading: "O diário é seu.",
      intro: "Este é o resumo. O resto está na política de privacidade.",
      items: [
        { name: "Sem anúncios", text: "Não há anúncios no Notura e não vendemos seus dados." },
        { name: "IA só quando você usa", text: "Uma foto ou um texto vai para a IA quando você envia para análise. Seu nome e seu e-mail não vão junto." },
        { name: "Leve com você", text: "Exporte seus registros em um arquivo quando quiser." },
        { name: "Exclua", text: "Exclua sua conta no app e tudo o que há nela sai também do nosso servidor." },
      ],
    },
    questions: {
      heading: "Perguntas frequentes",
      items: [
        { name: "Dá para contar calorias por foto?", text: "Sim, como estimativa. Você fotografa o prato, e a IA do Notura reconhece os alimentos e estima as quantidades e as calorias. Antes de salvar, você pode mudar uma quantidade ou tirar um alimento." },
        { name: "Qual é a precisão?", text: "É uma estimativa. Óleo, molhos e quantidades que não aparecem na foto mudam o resultado. Em produtos embalados, confie no rótulo: os dados do código de barras vêm de um banco de dados público e podem estar desatualizados." },
        { name: "O Notura é grátis?", text: "O diário, o leitor de código de barras e o registro de água e peso são grátis. No plano grátis, você pode usar a IA 15 vezes por dia, até 100 por mês; o Premium aumenta esses limites." },
        { name: "Tem para iPhone?", text: "Não, o Notura é só para Android." },
      ],
    },
    facts: {
      heading: "Bom saber",
      rows: [
        { label: "Celular", value: "Android" },
        { label: "Situação", value: "Em breve no Google Play" },
        { label: "Acesso", value: "Com uma conta do Google" },
        { label: "Internet", value: "Necessária para salvar refeições e usar a IA" },
        { label: "Idade", value: "A partir de 18 anos" },
        { label: "Idiomas", value: "Português do Brasil, inglês, turco, alemão, espanhol, francês, italiano" },
        { label: "Editora", value: "Sarper Studios" },
        { label: "Contato", value: "[email](email)" },
      ],
    },
  },
  privacy: {
    meta: {
      title: "Política de privacidade do Notura",
      description: "Quais dados o Notura coleta, o que a IA recebe, onde seus dados ficam e como excluí-los.",
    },
    heading: "Política de privacidade",
    intro:
      "O Notura é um diário de refeições, água e peso para Android. Esta página explica quais dados o app coleta, para quê, quem os trata e como você pode excluí-los. Ela vale para a versão 1 do Notura.",
    glance: {
      heading: "Em resumo",
      what: "O quê",
      where: "Para onde vai",
      rows: [
        { what: "Nome, e-mail e endereço da foto do perfil do Google", where: "Nosso servidor" },
        { what: "Endereço IP e informações do aparelho", where: "Nosso servidor" },
        { what: "Perfil, metas, refeições, água e peso", where: "Seu celular e nosso servidor" },
        { what: "Fotos de refeições que você salva", where: "Seu celular e um espaço privado no nosso servidor" },
        { what: "Foto ou texto que você envia para análise", where: "OpenAI, pelo nosso servidor" },
        { what: "Número do código de barras", where: "Open Food Facts" },
        { what: "Lembretes e relatórios em PDF salvos", where: "Só o seu celular" },
        { what: "Dados do cartão", where: "Google Play; nunca os vemos" },
      ],
    },
    sections: [
      {
        id: "responsible",
        heading: "Quem é o responsável",
        body: ["O Notura é publicado pela Sarper Studios. Para qualquer pergunta ou pedido sobre seus dados, escreva para [email](email)."],
      },
      {
        id: "sign-in",
        heading: "Acesso com o Google",
        body: [
          "Você entra com sua conta do Google. O Google nos informa seu e-mail, seu nome, o endereço da sua foto de perfil e um identificador da conta. Usamos isso para criar sua conta no Notura e reconhecer você quando volta.",
          "Quando você entra, nosso servidor guarda no registro da sessão seu endereço IP e informações técnicas do app ou do aparelho. Isso mantém você conectado e ajuda a proteger sua conta. Esses registros são excluídos junto com a conta.",
          "Não recebemos sua senha do Google e não podemos ver seu Gmail, seus contatos ou seus arquivos.",
        ],
      },
      {
        id: "diary",
        heading: "O que você registra",
        body: [
          {
            list: [
              "Perfil: gênero, ano de nascimento, altura e nível de atividade.",
              "Metas: tipo de objetivo, peso desejado, ritmo semanal e suas metas de calorias, nutrientes e água. Também guardamos suas metas de calorias anteriores.",
              "Refeições: nome, quantidade, calorias, proteína, carboidratos, gordura, horário e como você adicionou. Em produtos embalados, também o código de barras.",
              "Registros de água e peso e os alimentos que você marca como favoritos.",
              "Configurações: seu idioma e suas unidades.",
            ],
          },
          "Parte disso diz algo sobre a sua saúde. Usamos esses dados para o app funcionar para você: calcular suas metas, mostrar seu diário e seu progresso e trazer seus registros de volta quando você entra em outro celular.",
        ],
      },
      {
        id: "photos",
        heading: "Fotos das refeições",
        body: [
          "Você pode tirar uma foto ou escolher uma da galeria. O app reduz a imagem antes de enviar para análise.",
          "Se você adiciona a refeição ao diário, a foto é salva com ela: uma cópia no seu celular e outra em um espaço privado do nosso servidor que só a sua conta pode abrir. Ao excluir a refeição, a cópia do servidor também é excluída. A cópia no seu celular some na próxima vez que você abre o app, ou um dia depois se a foto for recente.",
          "Evite que pessoas ou documentos apareçam na imagem.",
        ],
      },
      {
        id: "ai",
        heading: "O que a IA recebe",
        body: [
          "A IA só trabalha quando você a usa. O pedido passa pelo nosso servidor e vai para a OpenAI, que o trata em nosso nome. O que é enviado depende do recurso:",
          {
            list: [
              "Foto: a foto e o idioma do app.",
              "Texto: o que você escreveu e o idioma do app.",
              "Ideias de refeições: qual é a refeição, as calorias e os nutrientes que restam no dia, até oito alimentos que você comeu há pouco, as ideias já mostradas e o país configurado no celular.",
              "Comentário sobre uma refeição: nome, horário, conteúdo e valores da refeição, suas metas e o tipo de objetivo, e a média de calorias, proteínas e gorduras dessa refeição nas últimas duas semanas.",
              "Comentário sobre o dia: nomes, horários, conteúdo e valores das refeições do dia, a água do dia, suas metas e o tipo de objetivo, e médias dos seus últimos sete dias, sem nomes de alimentos.",
              "Avaliação de um período (Premium): médias do período e de cada semana, divisão das calorias entre as refeições, suas metas, água, seu peso no início, por semana e no fim, e o tipo de objetivo. Sem nomes de alimentos.",
            ],
          },
          "Não acrescentamos seu nome, seu e-mail nem o identificador da sua conta a esses pedidos. Mesmo assim, o que você escreve ou fotografa pode conter informações pessoais: deixe de fora o que não quiser enviar.",
          "A OpenAI informa que, por padrão, não usa os dados enviados assim para treinar seus modelos e que guarda registros por até 30 dias para detectar abusos, ou por mais tempo se a lei exigir. Veja [a página da OpenAI sobre dados](openaiData).",
          "Nosso servidor guarda a resposta e um registro técnico do pedido (tipo, horário, modelo, tamanho, eventual erro e uma impressão irreversível), para não contar duas vezes um pedido repetido. A foto e o texto não ficam nele. Esse registro expira em 30 minutos e é excluído na próxima vez que você usa a IA ou quando exclui a conta. Também contamos quantas vezes você usa a IA, para aplicar os limites.",
          "Se você reportar um resultado da IA, recebemos o motivo, sua observação, parte do texto da IA, o recurso de onde ele veio, o idioma e a versão do app, mas nenhuma foto. Usamos esses relatos para corrigir erros e os apagamos depois de 12 meses, ou quando você exclui sua conta.",
        ],
      },
      {
        id: "barcode",
        heading: "Códigos de barras",
        body: [
          "Quando você lê ou digita um código, o celular envia o número ao [Open Food Facts](openFoodFacts), um banco de dados público de alimentos, para encontrar o produto. Como qualquer site, ele pode ver seu endereço IP.",
          "A imagem da câmera é lida no seu celular pelo ML Kit, do Google; nós não a enviamos a lugar nenhum. Segundo o Google, o ML Kit coleta informações do aparelho e do app, um identificador de instalação e dados de desempenho para diagnóstico e análise de uso. Veja [a página do Google sobre o ML Kit](mlkit).",
        ],
      },
      {
        id: "premium",
        heading: "Compra do Premium",
        body: [
          "O pagamento é feito pelo Google Play e nunca vemos os dados do seu cartão. Para liberar o Premium, recebemos e guardamos o token da compra, o produto, a situação da assinatura e a data de renovação ou de término, e conferimos tudo com o Google.",
        ],
      },
      {
        id: "permissions",
        heading: "Permissões no seu celular",
        body: [
          {
            list: [
              "Câmera: para fotografar refeições e ler códigos de barras.",
              "Notificações, vibração e início com o celular: para os lembretes que você ativa. Eles são agendados no seu celular, não enviados pelo nosso servidor.",
              "Internet e estado da rede: para entrar, salvar seu diário e usar a IA.",
              "Faturamento do Google Play: para o Premium.",
            ],
          },
          "O pacote do app também traz permissões de impressão digital que vêm com uma biblioteca do Android. O Notura não usa sua impressão digital.",
        ],
      },
      {
        id: "where",
        heading: "Onde seus dados ficam e quem os trata",
        body: [
          "Sua conta e seu diário ficam em servidores na Irlanda, na União Europeia. Estas empresas tratam dados para o app funcionar:",
          {
            list: [
              "[Supabase](supabase): acesso, banco de dados e armazenamento de fotos.",
              "[OpenAI](openai): pedidos à IA.",
              "[Google](google): acesso, pagamentos no Google Play e leitor de código de barras.",
              "[Open Food Facts](openFoodFacts): busca de produtos.",
            ],
          },
          "Elas podem tratar dados em outros países, inclusive nos Estados Unidos. Também compartilhamos dados se a lei nos obrigar.",
          "Não há anúncios no Notura e não incluímos nenhuma ferramenta de publicidade ou de análise de uso. Não vendemos seus dados.",
        ],
      },
      {
        id: "phone",
        heading: "O que fica no seu celular",
        body: [
          "O app mantém uma cópia do seu diário no celular. Ela é apagada quando você sai da conta, junto com as cópias das fotos das refeições. Os relatórios em PDF ficam até você excluí-los no app ou excluir a conta.",
          "Os dados do Notura não entram nos backups do Android nem na transferência de um celular para outro. Seu diário volta quando você entra na conta.",
        ],
      },
      {
        id: "retention",
        heading: "Por quanto tempo guardamos",
        body: [
          "Guardamos seus dados enquanto sua conta estiver aberta. Você pode excluir refeições e registros de água e peso um a um quando quiser.",
          "Quando você exclui a conta, apagamos do nosso servidor a conta, tudo o que está ligado a ela e suas fotos. Os backups e registros técnicos do nosso provedor de hospedagem ainda podem conter parte deles até serem substituídos ou excluídos. Veja [como excluir sua conta](delete).",
        ],
      },
      {
        id: "rights",
        heading: "Suas escolhas e seus direitos",
        body: [
          "No app, você pode corrigir seu perfil e seus registros, exportá-los em **Perfil** → **Dados e privacidade** → **Exportar seus dados** e excluir sua conta.",
          "Dependendo de onde você mora, leis como a LGPD, o GDPR, o UK GDPR ou a KVKK na Turquia podem dar a você o direito de ver seus dados, corrigi-los ou excluí-los, receber uma cópia, limitar o uso ou se opor a ele. Escreva para [email](email). Você também pode reclamar à autoridade de proteção de dados do seu país.",
        ],
      },
      {
        id: "age",
        heading: "Idade",
        body: ["O Notura é para maiores de 18 anos; o app pergunta seu ano de nascimento. Se você acha que alguém mais novo tem uma conta, escreva para nós: vamos verificar e excluí-la."],
      },
      {
        id: "security",
        heading: "Segurança",
        body: ["As conexões são criptografadas, cada conta só alcança os próprios registros e os links das fotos expiram em uma hora. Nenhum serviço é totalmente seguro. Se notar um problema, escreva para nós."],
      },
      {
        id: "website",
        heading: "Este site",
        body: ["As páginas do Notura não usam cookies e não medem visitas. A Cloudflare, que hospeda o site, trata dados comuns de conexão, como seu endereço IP, para exibi-las, e adiciona um pequeno script que esconde nosso e-mail de robôs."],
      },
      {
        id: "changes",
        heading: "Mudanças",
        body: ["Se o app passar a coletar ou usar os dados de outra forma, atualizaremos esta página e a data no topo."],
      },
    ],
  },
  terms: {
    meta: {
      title: "Termos de uso do Notura",
      description: "As regras para usar o Notura: idade, saúde, estimativas da IA, plano grátis, Premium e cancelamento.",
    },
    heading: "Termos de uso",
    intro: "Estas são as regras para usar o Notura. Ao usar o app, você as aceita.",
    sections: [
      {
        id: "service",
        heading: "O que é o Notura",
        body: ["O Notura é um diário de refeições, água e peso, com metas, ideias de refeições e relatórios de progresso. Ele é publicado pela Sarper Studios."],
      },
      {
        id: "account",
        heading: "Quem pode usar",
        body: ["Você precisa ter pelo menos 18 anos e entrar com a sua própria conta do Google. Cuide bem dela: você responde pelo que é feito com sua conta do Notura."],
      },
      {
        id: "health",
        heading: "Não é orientação médica",
        body: [
          "O Notura dá informações gerais. Não é um dispositivo médico, não faz diagnóstico e não trata nada. Suas metas vêm de fórmulas gerais que não conhecem seu estado de saúde.",
          "Fale com seu médico ou nutricionista antes de mudar sua alimentação, principalmente se você está grávida, tem uma doença como diabetes, toma remédios ou já teve um transtorno alimentar.",
          "O Notura não verifica alergênicos. Leia sempre o rótulo.",
        ],
      },
      {
        id: "estimates",
        heading: "Os valores são estimativas",
        body: ["A IA pode errar o alimento, a quantidade ou as calorias. Os dados dos produtos vêm do Open Food Facts, e os outros valores, de bancos de dados de alimentos e receitas típicas; eles também podem estar errados ou desatualizados. Confira o resultado antes de salvar."],
      },
      {
        id: "content",
        heading: "O que você adiciona continua seu",
        body: ["Seus registros e fotos são seus. Você nos permite guardá-los e tratá-los só para o app funcionar para você. Use apenas fotos que você tem o direito de usar."],
      },
      {
        id: "fair-use",
        heading: "Uso correto",
        body: ["Não tente entrar em contas de outras pessoas, burlar os limites, sobrecarregar o serviço ou usar o Notura para algo ilegal. Podemos restringir ou encerrar contas que façam isso."],
      },
      {
        id: "plans",
        heading: "Grátis e Premium",
        body: [
          "O plano grátis inclui 15 usos da IA por dia, até 100 por mês, e dois relatórios em PDF por mês, de 7 dias cada.",
          "O Premium inclui 30 usos da IA por dia, até 500 por mês, relatórios em PDF de 1 a 60 dias com o diário alimentar e avaliações de um período com IA.",
          "Os limites se renovam a cada dia e a cada mês, no horário UTC. O que não foi usado não se acumula.",
        ],
      },
      {
        id: "billing",
        heading: "Assinatura e pagamento",
        body: [
          "O Premium é uma assinatura mensal ou anual vendida no Google Play. O Google Play mostra o preço do seu país antes do pagamento. A assinatura se renova sozinha até você cancelar.",
          "Você pode cancelar no Google Play quando quiser e manter o Premium até o fim do período pago. Os reembolsos seguem as regras do Google Play e a lei do lugar onde você mora.",
          "Desinstalar o app ou excluir sua conta do Notura não cancela a assinatura. Cancele antes no Google Play.",
        ],
      },
      {
        id: "leaving",
        heading: "Deixar o Notura",
        body: ["Você pode parar de usar o Notura quando quiser e [excluir sua conta](delete)."],
      },
      {
        id: "availability",
        heading: "Disponibilidade",
        body: ["Trabalhamos para manter o Notura no ar, mas não podemos prometer que ele estará sempre disponível ou livre de erros. Recursos podem mudar ou deixar de existir."],
      },
      {
        id: "liability",
        heading: "Nossa responsabilidade",
        body: ["Até onde a lei permite, não respondemos por perdas causadas pela confiança em estimativas ou por interrupções. Nada aqui tira os direitos que a lei dá a você como consumidor nem limita a responsabilidade que a lei não permite limitar."],
      },
      {
        id: "changes",
        heading: "Mudanças e contato",
        body: ["Se estes termos mudarem, atualizaremos esta página e a data no topo. Como tratamos seus dados está na [política de privacidade](privacy). Se tiver dúvidas, escreva para [email](email)."],
      },
    ],
  },
  deletion: {
    meta: {
      title: "Excluir sua conta do Notura",
      description: "Como excluir sua conta do Notura no app ou por e-mail, o que é excluído e o que não é.",
    },
    heading: "Excluir sua conta do Notura",
    intro: "Você pode excluir sua conta e os dados dela no app. Se não conseguir entrar, escreva para nós e faremos isso por você.",
    sections: [
      {
        id: "in-app",
        heading: "No app",
        body: [
          {
            steps: [
              "Abra o Notura e toque em **Perfil**.",
              "Toque no seu nome, no topo, para abrir **Conta**.",
              "Em **Gerenciamento da conta**, toque em **Excluir conta**.",
              "Toque em **Continuar** e depois em **Excluir definitivamente**.",
            ],
          },
          "Sua conta é excluída na hora e não pode ser recuperada. Se quiser ficar com seus registros, use antes **Exportar seus dados** em **Perfil**.",
          "Ainda está configurando o app? O ícone de conta no topo abre a mesma tela.",
        ],
      },
      {
        id: "by-email",
        heading: "Se você não consegue entrar no app",
        body: [
          "Escreva para [email](email) com o assunto “Excluir minha conta do Notura”, de preferência do e-mail que você usa no Notura. Se escrever de outro endereço, diga qual é o da conta.",
          "Antes de excluir qualquer coisa, vamos confirmar que a conta é sua. Vamos excluí-la em até 30 dias após receber seu pedido. Não envie senhas, códigos de acesso, fotos de refeições ou informações de saúde.",
        ],
      },
      {
        id: "deleted",
        heading: "O que é excluído",
        body: [
          {
            list: [
              "Do nosso servidor: sua conta e seus dados de acesso, perfil, metas, refeições, favoritos, registros de água e peso, fotos de refeições, registros e contadores da IA, contadores de relatórios e os dados do Premium.",
              "Do celular em que você exclui a conta: a cópia do diário, as cópias das fotos das refeições, os relatórios em PDF salvos e as configurações de lembretes.",
            ],
          },
          "Não guardamos uma cópia do seu diário. Os backups e registros técnicos do nosso provedor de hospedagem ainda podem conter alguns dados, como o identificador da sua conta, até serem substituídos ou excluídos.",
        ],
      },
      {
        id: "not-deleted",
        heading: "O que você mesmo precisa remover",
        body: [
          {
            list: [
              "Uma assinatura Premium: cancele no Google Play, em **Pagamentos e assinaturas**, ou ela continuará se renovando. O Google Play mantém o próprio histórico de compras.",
              "Os arquivos que você exportou ou compartilhou.",
            ],
          },
          "Sua conta do Google não é afetada.",
        ],
      },
      {
        id: "without-account",
        heading: "Excluir só uma parte dos dados",
        body: ["Para isso você não precisa encerrar a conta. No app, você pode excluir refeições, registros de água e peso e relatórios em PDF salvos, um a um. Ao excluir uma refeição, a foto dela também sai do nosso servidor."],
      },
    ],
    mailSubject: "Excluir minha conta do Notura",
    mailButton: "Escreva para nós",
  },
};
