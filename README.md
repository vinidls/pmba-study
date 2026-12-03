# PMBA Study

Plataforma web para organização e acompanhamento dos estudos de
candidatos ao concurso de **Soldado da Polícia Militar da Bahia
(PMBA)**.

O PMBA Study reúne recursos de planejamento, registro de sessões de
estudo, acompanhamento de questões e revisão de conteúdos em um único
ambiente. O objetivo é ajudar o estudante a transformar o edital em uma
rotina organizada, acompanhar a própria evolução e identificar os
assuntos que precisam de mais atenção.

> **Status do projeto:** em desenvolvimento. Este repositório documenta
> a proposta, a estrutura conhecida e as funcionalidades relatadas como
> implementadas. Os módulos ainda não concluídos aparecem identificados
> como planejados.

------------------------------------------------------------------------

## Índice

-   [Visão geral](#visão-geral)
-   [Funcionalidades](#funcionalidades)
-   [Conteúdo programático](#conteúdo-programático)
-   [Tecnologias e arquitetura](#tecnologias-e-arquitetura)
-   [Autenticação e segurança](#autenticação-e-segurança)
-   [Publicação](#publicação)
-   [Desenvolvimento local](#desenvolvimento-local)
-   [Estrutura e dados](#estrutura-e-dados)
-   [Roadmap](#roadmap)
-   [Boas práticas para contribuição](#boas-práticas-para-contribuição)
-   [Avisos](#avisos)

------------------------------------------------------------------------

## Visão geral

A preparação para concursos exige consistência, planejamento e
acompanhamento. O PMBA Study foi pensado para centralizar atividades que
normalmente ficam distribuídas entre planilhas, anotações e aplicativos
diferentes.

Com a plataforma, o estudante pode organizar o estudo por matéria e
assunto, registrar o tempo dedicado, acompanhar o desempenho em questões
e consultar revisões programadas.

O conteúdo inicial utiliza como referência o edital facilitado do
concurso PMBA de 2022 para Soldado. Essa referência serve como ponto de
partida e pode ser atualizada quando um novo edital for publicado.

### Objetivos

-   Organizar o conteúdo do edital por matérias e assuntos.
-   Planejar a rotina semanal de estudos.
-   Registrar o tempo efetivamente estudado.
-   Acompanhar questões resolvidas, acertos e erros.
-   Visualizar evolução e desempenho.
-   Apoiar a revisão periódica dos conteúdos.
-   Manter os dados de cada estudante separados e protegidos.

------------------------------------------------------------------------

## Funcionalidades

### Disponíveis na versão atual

As funcionalidades abaixo foram descritas como implementadas na versão
publicada. Como o projeto continua em desenvolvimento, recomenda-se
validar cada fluxo diretamente na aplicação.

  -----------------------------------------------------------------------
  Funcionalidade                      Descrição
  ----------------------------------- -----------------------------------
  Cadastro e login                    Autenticação de usuários por meio
                                      do Supabase Auth.

  Recuperação de senha                Fluxo de recuperação de acesso por
                                      e-mail.

  Sessão autenticada                  Persistência da sessão e proteção
                                      de áreas que exigem login.

  Dashboard                           Indicadores de estudo, questões,
                                      metas e desempenho.

  Edital                              Organização das matérias e dos
                                      assuntos de estudo.

  Cronômetro                          Iniciar, pausar, continuar e
                                      finalizar sessões de estudo.

  Histórico                           Consulta dos registros de estudo
                                      realizados.

  Registro de questões                Registro do total de questões,
                                      acertos e erros.

  Metas                               Acompanhamento e configuração de
                                      metas de estudo.

  Revisões                            Geração de revisões programadas
                                      após o primeiro estudo de um
                                      assunto.

  Navegação por seções                Endereços internos para manter a
                                      seção ao atualizar a página.
  -----------------------------------------------------------------------

### Regras importantes

-   O total de questões informado deve corresponder à soma de acertos e
    erros.
-   Registros inválidos não devem ser enviados ao banco de dados.
-   O tempo contabilizado deve vir das sessões efetivamente registradas.
-   O planejamento não deve duplicar o tempo registrado pelo cronômetro.
-   Revisões programadas não devem ser criadas em duplicidade para o
    mesmo evento de estudo.
-   Os dados pessoais e de desempenho devem permanecer vinculados ao
    usuário autenticado.

------------------------------------------------------------------------

## Conteúdo programático

A estrutura inicial do edital está organizada em **12 matérias e 104
assuntos**, tomando como referência o material de estudo baseado no
edital facilitado PMBA 2022 --- Soldado.

Matérias cadastradas na estrutura inicial:

1.  Língua Portuguesa
2.  História do Brasil
3.  Geografia do Brasil
4.  Matemática
5.  Atualidades
6.  Informática
7.  Direito Constitucional
8.  Direitos Humanos
9.  Direito Administrativo
10. Direito Penal
11. Igualdade Racial e de Gênero
12. Direito Penal Militar

**Atenção:** a lista é uma referência inicial de organização. O
candidato deve conferir o edital oficial vigente e seus eventuais
retificadores antes de utilizar o conteúdo como fonte definitiva de
preparação.

------------------------------------------------------------------------

## Tecnologias e arquitetura

A versão atual foi desenvolvida com uma estrutura web baseada em **HTML,
CSS e JavaScript**, utilizando o Supabase para serviços de backend e a
Vercel para publicação.

  -----------------------------------------------------------------------
  Tecnologia/serviço                  Utilização
  ----------------------------------- -----------------------------------
  HTML                                Estrutura das páginas e componentes
                                      da interface.

  CSS                                 Estilização e adaptação da
                                      interface a diferentes telas.

  JavaScript                          Interações, validações, navegação e
                                      regras da aplicação.

  Supabase                            Backend, banco de dados e
                                      autenticação.

  Supabase Auth                       Cadastro, login, sessão e
                                      recuperação de senha.

  PostgreSQL                          Armazenamento dos dados da
                                      aplicação por meio do Supabase.

  Vercel                              Hospedagem e publicação da
                                      aplicação web.

  Git e GitHub                        Versionamento e armazenamento do
                                      código-fonte.
  -----------------------------------------------------------------------

A arquitetura existente deve ser preservada durante a evolução do
projeto. Alterações estruturais ou migrações de tecnologia devem ser
justificadas tecnicamente e planejadas para não comprometer os dados e
funcionalidades já existentes.

------------------------------------------------------------------------

## Autenticação e segurança

A aplicação utiliza autenticação do Supabase. Os dados de cada usuário
devem ser protegidos por políticas de **Row Level Security (RLS)** no
banco de dados.

Princípios de segurança do projeto:

-   Cada usuário deve acessar somente os próprios dados privados.
-   A autenticação deve ser validada pelo Supabase, não apenas pela
    interface.
-   As políticas RLS devem permanecer habilitadas nas tabelas que
    armazenam dados de usuários.
-   A chave `service_role` do Supabase nunca deve ser incluída no código
    enviado ao navegador ou no repositório.
-   Somente as chaves públicas apropriadas para o frontend podem ser
    utilizadas na aplicação.
-   Permissões administrativas devem ser controladas no backend/banco de
    dados, nunca apenas por uma condição visual no frontend.
-   Conteúdos globais, como materiais e videoaulas, devem ser separados
    dos registros privados de estudo.
-   Alterações no banco devem ser feitas por migrações incrementais,
    documentadas e verificadas.

### Variáveis e configurações

As credenciais e configurações privadas não devem ser versionadas.

Se o projeto utilizar variáveis de ambiente, mantenha os valores reais
em configurações locais não versionadas e no painel de hospedagem. Um
arquivo de exemplo pode documentar apenas os nomes das variáveis
necessárias, sem valores secretos.

Nunca publique: - Senhas. - Tokens de acesso. - Chaves `service_role`. -
Arquivos `.env` com credenciais reais. - Dados pessoais ou registros
reais de usuários.

------------------------------------------------------------------------

## Publicação

A versão publicada está disponível em:

**[Abrir PMBA Study](https://pmba-study-vdlss.vercel.app)**

A aplicação é hospedada na Vercel e utiliza serviços do Supabase.

Para que o login e os redirecionamentos funcionem corretamente em
produção, as URLs da aplicação devem estar configuradas nas opções de
autenticação do Supabase, incluindo a URL principal e os endereços de
redirecionamento autorizados.

A publicação de novas versões deve ser precedida por testes das
funcionalidades afetadas.

------------------------------------------------------------------------

## Desenvolvimento local

As instruções exatas de instalação dependem dos arquivos e scripts
presentes na versão do código-fonte. A versão atual utiliza HTML, CSS e
JavaScript, portanto não se deve presumir a existência de comandos de
instalação de um projeto React, Vite ou Node.js.

Fluxo geral recomendado:

1.  Clone o repositório.
2.  Confira os arquivos de entrada e as instruções específicas do
    projeto.
3.  Configure a conexão com o Supabase usando as credenciais apropriadas
    para desenvolvimento.
4.  Não utilize dados reais de usuários em ambientes de teste.
5.  Execute a aplicação com um servidor local compatível com a estrutura
    do projeto.
6.  Teste autenticação, navegação, cronômetro, registro de questões e
    persistência.
7.  Revise as alterações antes de enviar para o repositório ou publicar.

Exemplo para clonar:

``` bash
git clone URL_DO_REPOSITORIO
cd NOME_DO_REPOSITORIO
```

> Substitua `URL_DO_REPOSITORIO` e `NOME_DO_REPOSITORIO` pelos dados do
> seu repositório. Consulte os arquivos do projeto para identificar o
> método correto de execução local.

------------------------------------------------------------------------

## Estrutura e dados

O Supabase armazena informações relacionadas à conta, ao edital e à
rotina de estudos. A estrutura existente inclui dados utilizados por
recursos como sessões de estudo, questões, metas, progresso e revisões.

A evolução do banco deve priorizar:

-   Reutilização das tabelas existentes.
-   Migrações aditivas sempre que possível.
-   Preservação dos registros existentes.
-   Integridade dos relacionamentos.
-   Políticas RLS adequadas para cada tabela.
-   Backup e procedimento de recuperação antes de alterações relevantes.

Novas tabelas ou colunas devem ser documentadas quando forem
introduzidas. Não se deve presumir que funcionalidades planejadas já
possuam tabelas implementadas.

------------------------------------------------------------------------

## Roadmap

Os itens abaixo representam a evolução planejada do projeto. Eles não
devem ser considerados concluídos até que estejam implementados,
testados e publicados.

### Segunda fase --- módulos planejados

-   [ ] **Plano semanal de estudos:** calendário semanal, horários,
    duração planejada, atividades concluídas e integração com as sessões
    reais.
-   [ ] **Anotações:** notas, dúvidas e pontos importantes vinculados a
    matérias e assuntos.
-   [ ] **Revisões aprimoradas:** painel de revisões do dia, atrasadas e
    futuras, com histórico e observações.
-   [ ] **Videoaulas e materiais:** cadastro e organização de links por
    matéria e assunto, com acompanhamento individual do progresso.
-   [ ] **Relatórios:** gráficos e indicadores por período, matéria e
    assunto, com exportação de dados.
-   [ ] **Gerenciamento da conta:** preferências, alteração segura de
    senha e opção de exclusão de conta.
-   [ ] **PWA:** possibilidade de instalação, experiência mobile
    aprimorada e tratamento de conexão instável.

### Melhorias contínuas

-   [ ] Testes em navegadores reais.
-   [ ] Validação em computadores, tablets e celulares.
-   [ ] Melhorias de acessibilidade.
-   [ ] Documentação das migrações do banco.
-   [ ] Testes automatizados dos principais fluxos.
-   [ ] Atualização do conteúdo quando houver novo edital oficial.

------------------------------------------------------------------------

## Boas práticas para contribuição

Contribuições, sugestões e relatos de problemas são bem-vindos.

Antes de propor uma alteração:

1.  Descreva o problema ou a melhoria desejada.
2.  Informe os passos para reproduzir o problema, quando aplicável.
3.  Evite incluir dados pessoais, senhas, tokens ou informações privadas
    em issues e commits.
4.  Explique se a alteração afeta o banco de dados, a autenticação ou as
    permissões.
5.  Preserve a compatibilidade com os dados existentes.
6.  Teste os fluxos relacionados antes de enviar a alteração.

Para mudanças no banco de dados, inclua a migração correspondente e
explique como validar e, se necessário, reverter a alteração.

------------------------------------------------------------------------

## Avisos

-   O PMBA Study é uma ferramenta de organização e acompanhamento de
    estudos.
-   O projeto não é uma plataforma oficial da Polícia Militar da Bahia.
-   Não há vínculo institucional declarado com a PMBA ou com o Governo
    do Estado da Bahia.
-   O conteúdo programático inicial utiliza um edital anterior como
    referência e pode precisar de atualização.
-   A plataforma não substitui a leitura do edital oficial, seus anexos
    e retificações.
-   Links de videoaulas e materiais externos permanecem sujeitos às
    regras e aos direitos de seus respectivos autores.

------------------------------------------------------------------------

## Licença

Nenhuma licença de uso foi especificada neste documento. Até que uma
licença seja escolhida e adicionada ao repositório, não presuma que o
código possa ser redistribuído, modificado ou utilizado por terceiros
livremente.

------------------------------------------------------------------------

**PMBA Study** --- organização, consistência e acompanhamento na
preparação para o concurso.
