# Marcelo Figueiredo — Gestão Odontológica

Interface inicial de um sistema de gestão para consultório odontológico, com identidade visual própria inspirada no posicionamento profissional do Dr. Marcelo Figueiredo.

## Tecnologias
- React + Vite
- Framer Motion (transições e microinterações)
- Recharts (gráficos)
- Lucide React (ícones)
- CSS responsivo próprio

## Executar localmente
```bash
npm install
npm run dev
```

Para validar a versão de produção:
```bash
npm run build
npm run preview
```

## Módulos da primeira interface
- Visão geral
- Agenda
- Pacientes
- Prontuários
- Tratamentos
- Financeiro
- Estoque
- Relatórios
- Configurações

## Importante
Esta entrega é um protótipo de interface com dados fictícios. Os formulários e navegação demonstram o fluxo visual, mas ainda não gravam informações em um banco de dados. Antes de cadastrar pacientes reais ou informações clínicas, será necessário implementar autenticação, perfis de acesso, banco de dados seguro, trilha de auditoria, backups e controles de privacidade adequados à LGPD.

## Próximas etapas sugeridas
1. Definir banco de dados e autenticação.
2. Implementar cadastro e edição persistente de pacientes.
3. Construir agenda com disponibilidade e confirmação de consultas.
4. Implementar prontuário clínico com controle de acesso.
5. Integrar financeiro, estoque e relatórios aos dados reais.
6. Adicionar testes, logs, backups e publicação.