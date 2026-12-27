window.WS_REPOS=[
{id:'mikrotik-mcp',cat:'MCP server',tag:'Manage MikroTik RouterOS devices from any AI assistant.',
desc:'A bridge between AI assistants and MikroTik RouterOS. Describe a change in plain language; the server turns it into typed tool calls and runs them over SSH: VLANs, firewall and NAT rules, routing, DHCP, DNS, WireGuard and more.',
lang:'Python',lic:'MIT',dist:'PyPI · GHCR',
feats:['Runs over stdio, SSE or streamable HTTP, so it fits desktop clients, agents and long-running servers.','One server for a fleet: a multi-device inventory, with a <code>device</code> argument on each tool.','Read-only mode hides every tool that changes a router. Sensitive-output redaction is one flag away.','Listed on the MCP Registry as <code>io.github.wiresage/mikrotik-mcp</code>.'],
qs:[
{t:'Claude Code',l:['# add it from the MCP Registry','$ claude mcp add io.github.wiresage/mikrotik-mcp'],n:'The client installs mcp-server-mikrotik from PyPI and asks for MIKROTIK_HOST, MIKROTIK_USERNAME and MIKROTIK_PASSWORD.'},
{t:'uvx',l:['# set the connection, then start the server over stdio','$ export MIKROTIK_HOST=192.168.88.1 MIKROTIK_USERNAME=admin MIKROTIK_PASSWORD=your_password','$ uvx mcp-server-mikrotik'],n:'Add --read-only to hide every tool that changes a router. Use MIKROTIK_KEY_FILENAME for key-based login.'},
{t:'Docker',l:['# multi-arch image (amd64, arm64) from GitHub Container Registry','$ docker run --rm -i \\','    -e MIKROTIK_HOST=192.168.88.1 \\','    -e MIKROTIK_USERNAME=admin \\','    -e MIKROTIK_PASSWORD=your_password \\','    ghcr.io/wiresage/mikrotik-mcp:latest'],n:'For a fleet, mount an inventory file and set MIKROTIK_INVENTORY_FILE instead of the single-device settings.'}],
links:[['Documentation ↗','https://www.mikrotik-mcp.com/docs/'],['Issues','https://github.com/wiresage/mikrotik-mcp/issues']]},
{id:'routeros-lsp',cat:'Language server',tag:'Syntax, scope and command checks for RouterOS .rsc scripts.',
desc:'A Language Server Protocol server for MikroTik RouterOS scripts. It gives editors and AI coding agents immediate feedback while they write .rsc files: syntax errors, unknown menus, commands and parameters, and variable-scope mistakes.',
lang:'Python',lic:'MIT',dist:'PyPI',
feats:['Suggests the command you meant, and offers completion, hover, a symbol outline and folding in any LSP client.','<code>routeros-lsp check</code> runs the same analysis in CI, a pre-commit hook, or on a script an agent just wrote.','A Claude Code plugin is included. Python 3.10 or newer, no other dependencies.','Where the RouterOS documentation is silent, behaviour was measured on a router and written down, not guessed.'],
qs:[
{t:'Check scripts',l:['# Python 3.10+, no other dependencies','$ pipx install routeros-lsp','$ routeros-lsp check backup.rsc scripts/'],n:'Findings print as path:line:column: severity: message [rule]. The exit status is 1 when errors are found.'},
{t:'Editor',l:['# speaks LSP over stdio, language id: routeros','$ uvx routeros-lsp --stdio'],n:'Start it from any LSP client for the language id routeros.'}],
links:[['PyPI ↗','https://pypi.org/project/routeros-lsp/'],['Issues','https://github.com/wiresage/routeros-lsp/issues']]},
{id:'routeros-skills',cat:'Agent skills',tag:'34 skills that teach AI agents how RouterOS works.',
desc:'Agent skills that teach AI coding agents how to work with MikroTik RouterOS. Each skill is a short, task-oriented SKILL.md plus the official documentation for that area as plain Markdown, so the agent looks up the exact command instead of guessing.',
lang:'Markdown · shell',lic:'MIT',dist:'skills.sh · script',
feats:['34 skills for RouterOS 7: firewall, routing, BGP and OSPF, VPN, wireless, scripting and more.','Loaded on demand: an agent reads only each skill’s name and description until a task matches.','Uses the portable Agent Skills format. Works with Claude Code, Codex, GitHub Copilot and any agent that reads SKILL.md folders.','The instructions and scripts are MIT. The reference pages are MikroTik’s documentation and stay MikroTik’s.'],
qs:[
{t:'skills CLI',l:['# needs Node 22.20 or newer','$ npx skills add wiresage/routeros-skills -s routeros-firewall routeros-vpn'],n:'Leave out -s to choose skills and agents interactively. Add --list to only show what is available.'},
{t:'Script',l:['$ git clone https://github.com/wiresage/routeros-skills.git','$ cd routeros-skills','$ scripts/install-skills.sh --target ~/.claude/skills'],n:'Use --link to symlink instead of copy, so git pull updates the installed skills. A PowerShell installer is included.'}],
links:[['skills.sh ↗','https://skills.sh/wiresage/routeros-skills'],['Issues','https://github.com/wiresage/routeros-skills/issues']]},
{id:'claude-plugins',cat:'Plugin marketplace',tag:'Install WireSage projects into Claude Code with one command.',
desc:'A Claude Code plugin marketplace from WireSage. It lists plugins that bundle WireSage projects, so one command installs everything a plugin needs.',
lang:'JSON · Markdown',lic:'MIT',dist:'Claude Code',
feats:['The <code>mikrotik</code> plugin bundles <button data-go="routeros-skills">routeros-skills</button> <button data-go="mikrotik-mcp">mikrotik-mcp</button> and <button data-go="routeros-lsp">routeros-lsp</button>: skills, an MCP server and a language server.','Each project keeps its own repository and releases. The marketplace only references them.','Needs <code>uv</code>, which provides uvx. Set MIKROTIK_HOST, MIKROTIK_USERNAME and MIKROTIK_PASSWORD (or MIKROTIK_KEY_FILENAME) before starting Claude Code.'],
qs:[
{t:'Shell',l:['$ claude plugin marketplace add wiresage/claude-plugins','$ claude plugin install mikrotik@wiresage'],n:'claude plugin details mikrotik lists what the plugin added: the skills, the MCP server and the language server.'},
{t:'In Claude Code',l:['/plugin marketplace add wiresage/claude-plugins','/plugin install mikrotik@wiresage'],n:'The marketplace is named wiresage, so a plugin installs as plugin@wiresage.'}],
links:[['Issues','https://github.com/wiresage/claude-plugins/issues']]},
{id:'sagebox',cat:'Web app',tag:'Manage MikroTik RouterOS from your browser, with an AI assistant built in.',
desc:'A self-hosted web app for the everyday work you would do in WinBox: connect to a router, look at it, change it. The assistant reads your routers, shows what you ask for on screen and proposes changes that wait for your approval.',
lang:'Python · TypeScript',lic:'MIT',dist:'Docker',
feats:['A change reaches a router only after you have seen the exact commands and approved them, inside RouterOS Safe Mode, with a history entry.','Ask to see something and it opens as a live table, form or chart in a dialog.','Several routers in one window. You bring the model: GitHub Copilot, or an API key for OpenAI, Anthropic or a compatible server.','Built on <button data-go="mikrotik-mcp">mikrotik-mcp</button>, <button data-go="routeros-skills">routeros-skills</button> and <button data-go="routeros-lsp">routeros-lsp</button>. Early software: try it on a lab router first.'],
qs:[
{t:'Docker',l:['# build from source and start on http://localhost:8765','$ git clone https://github.com/wiresage/sagebox.git && cd sagebox','$ docker build -t ghcr.io/wiresage/sagebox:latest .','$ mkdir -m 700 secrets','$ openssl rand -base64 32 > secrets/key && chmod 644 secrets/key','$ docker compose up -d'],n:'Sign in with the password admin, then change it: docker compose exec sagebox sagebox set-password.'}],
links:[['Demo ↗','https://github.com/wiresage/sagebox#demo'],['Issues','https://github.com/wiresage/sagebox/issues']]}
];
