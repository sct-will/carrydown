# Modos de entrega: os modos planejados e os esboços de contrato

A versão 1 do carrydown oferece suporte à entrega incorporada: o material aprovado fica no repositório de engenharia, disponível para todos que podem lê-lo. Os outros dois modos de entrega descritos abaixo estão planejados. Esta página é o contrato que os formatos da versão 1 respeitam, para que esses modos possam ser adicionados depois sem um novo projeto. Ela reproduz a Parte H da especificação do repasse. Para as posições de suporte em linguagem simples, leia [as perguntas de segurança corporativa](enterprise-security.md); para o detalhe técnico, leia [o guia de segurança](security.md).

Reservar uma extensão de formato não significa oferecer suporte. Os dois modos estão **Planejados: indisponíveis na versão 1**. Os projetos de endpoints, os fluxos de autenticação, a hospedagem, o cache e os produtos de armazenamento ficam para as especificações futuras. As escolhas em aberto estão indicadas.

## H1. Restrições comuns que a versão 1 precisa respeitar desde já

- A identidade e a integridade do pacote dependem de `content_sha256` e do manifesto de conteúdo, nunca de um caminho no repositório ou de uma URL do GitHub.
- As liberações vinculam um manifesto de conteúdo exato à autoridade de aprovação, ao público, aos destinos, às versões das fontes e às permissões de uso posterior. Os modos futuros acrescentam campos em `extensions`; eles não alteram os campos existentes.
- O local de armazenamento não estabelece autorização. Um pacote encontrado em um repositório de armazenamento não fica, por isso, aprovado para quem o lê.
- Os campos `bundle_format`, `receipt_format` e `format` são inteiros; os leitores recusam formatos que não conhecem. `extensions` é um mapa indexado pelo nome do modo, com seu próprio inteiro `format`.
- Um modo sem suporte, ou um controle obrigatório ausente, provoca uma recusa clara (`restricted-destination-unsupported`). Nunca há recurso à entrega incorporada.
- Os metadados privados de aprovação e de identidade não aparecem no repositório de engenharia; o recibo leva apenas o que o verificador precisa para encontrar as evidências.

## H2. Os dois esboços

| Área do contrato | Entrega armazenada restrita | Recuperação intermediada |
| --- | --- | --- |
| Finalidade | Distribuir pacotes aprovados por meio de um repositório de armazenamento com público mais restrito que o do repositório de engenharia. | Entregar o contexto aprovado depois de verificar a autorização a cada recuperação. |
| Limite de acesso | O repositório de armazenamento e o ambiente do destinatário controlam o acesso. | O serviço de recuperação e o sistema de identidade controlam o acesso. |
| Aprovação | Identificar o pacote aprovado exato, o público, o destino e os usos posteriores permitidos. | Manter os mesmos requisitos de aprovação, mais a autorização de recuperação vigente. |
| Atualidade e retirada | Definir o uso offline permitido e reconhecer que as cópias existentes não podem ser recolhidas. | Definir verificações de status atual, comportamento em caso de indisponibilidade e retirada de recuperações futuras. O texto em claro já entregue continua fora do alcance de recolhimento. |
| Evidências | Identificar a liberação e a versão do pacote usadas. Distinguir os registros de distribuição dos registros de leitura efetiva. | Registrar solicitante, liberação, versão do pacote, decisão de autorização e horário, sem registrar conteúdo confidencial. |
| Status de suporte | Planejado; indisponível na versão 1. | Planejado; indisponível na versão 1. |
| Em aberto | Tipo de repositório de armazenamento (repositório git privado, armazenamento de objetos, registro); como a skill dos engenheiros descobre o local do repositório de armazenamento sem lê-lo de um arquivo rastreado; política de cache offline. | Protocolo (um servidor de recursos sobre um protocolo aberto de agentes é o candidato principal); integração de identidade; comportamento em caso de indisponibilidade; quais agentes podem apresentar a identidade do usuário. |
