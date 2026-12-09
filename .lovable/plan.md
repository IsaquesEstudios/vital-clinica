# Destacar os botões de contato da página inicial

## Sugestão visual
- **Agendar consulta:** usar o terracota sólido da identidade Vitalcor, com texto branco e ícone de calendário, tornando-o a ação principal. Retirar apenas desses botões a regra que atualmente troca o terracota por azul.
- **Falar no WhatsApp:** manter o contorno azul-petróleo para diferenciar as duas ações e substituir o símbolo circular pelo ícone reconhecível do WhatsApp.
- Usar o tamanho **grande** já disponível no design da clínica nos dois botões, com alinhamento uniforme dos ícones e textos.
- No celular, acomodar os botões em linhas separadas quando necessário, sem cortar os textos.

Essa combinação destaca o agendamento sem criar duas ações concorrentes nem introduzir uma cor fora da identidade da clínica.

## Escopo e comportamento
- Alterar somente os dois botões selecionados no início da página inicial e as opções necessárias para definir seu tamanho.
- Preservar os textos, o aviso antes de abrir o WhatsApp, as mensagens prontas e a contagem de cliques.
- Não mudar os demais botões, o cabeçalho, o rodapé ou outras páginas.

## Detalhes técnicos
- Usar as variantes e o tamanho `lg` do design system existente, sem modificar seus arquivos ou criar uma nova aparência de botão.
- Permitir tamanho opcional em `WhatsAppLink` e `ActionButton`, mantendo o tamanho atual como padrão para todos os demais usos.
- Substituir apenas os símbolos desses dois botões por ícones vetoriais de calendário e WhatsApp, decorativos para leitores de tela, com dimensões vindas dos tokens existentes.
- Limitar os ajustes de disposição e remoção da cor sobrescrita ao grupo selecionado na página inicial.

## Verificação
- Conferir os dois botões em computador e celular, incluindo ícones, legibilidade e ausência de sobreposição.
- Abrir o aviso pelos dois botões e confirmar que o destino e a mensagem geral permanecem corretos.
- Executar os testes existentes relacionados ao WhatsApp para verificar que o rastreamento não mudou.
