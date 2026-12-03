# claude-skills

Skills for [Claude Code](https://claude.com/claude-code) that I created and share for free.

A skill is a folder with instructions (and sometimes scripts) that Claude Code loads when you ask for a certain kind of task. You type a command such as `/design-audit`, and Claude follows the steps in the skill.

## Skills

| Skill | Command | What it does | Needs |
|---|---|---|---|
| [design-audit](skills/design-audit/) | `/design-audit` | Reviews the visual design and aesthetics of a website. Scores 15 criteria from 1 to 5, shows for each what a top score looks like and how to get there, compares with competitors, and can be run again to show progress. Read-only: it never changes the site. | Node 22 or newer, Google Chrome, Python with Pillow |

Each skill is added here only after I checked it for private data and license issues.

## How to install a skill

1. Download this repository (green **Code** button, then **Download ZIP**), or clone it:
   ```
   git clone https://github.com/mindfulaiacademy/claude-skills.git
   ```
2. Copy the folder of the skill you want from `skills/` into your Claude Code skills folder:
   - Windows: `C:\Users\<your name>\.claude\skills\`
   - Mac and Linux: `~/.claude/skills/`
3. Start Claude Code and type the command of the skill (for example `/skill-name`).

Each skill has its own `README.md`. It lists what you need (for example Node or Chrome) and how to use the skill.

## Read a skill before you install it

A skill can tell Claude to run commands and scripts on your computer. Open the files of a skill and read them before you install it. This applies to every skill from every source, including this one.

## License

[MIT](LICENSE). You can use, change and share the skills. Keep the license notice with them.

## Feedback

If you find a mistake or have an idea, open an issue in this repository.
