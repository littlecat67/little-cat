import json
import os
from pathlib import Path

import requests
from dotenv import load_dotenv

ROOT = Path(__file__).resolve().parents[1]


# Edit by GPT from html to astro


def display_name(option):
    """指令／子指令名稱優先取 en-US 在地化名稱，讓輸出的 path 與 usage
    和文件、以及實際註冊的英文名稱一致。參數名稱不動。"""
    localizations = option.get('name_localizations') or {}
    return localizations.get('en-US') or option.get('name')


def build_commands(commands):
    def walk(node, path, category, group=None):
        options = node.get('options', [])
        children = [option for option in options if option.get('type') in (1, 2)]
        if children:
            for child in children:
                name = display_name(child)
                child_group = name if child['type'] == 2 else group
                yield from walk(child, [*path, name], f'{path[0]} / {child_group or "Sub Command"}', child_group)
        elif node.get('type') != 2:
            name = ' '.join(path)
            usage = '/' + name
            arguments = []
            for option in options:
                key = option['name']
                usage += f' <{key}>' if option.get('required') else f' [{key}]'
                arguments.append({'name': key, 'description': option.get('description') or '無說明'})
            yield {
                'path': name,
                'category': category,
                'description': node.get('description') or '沒有提供說明。',
                'usage': usage,
                'arguments': arguments,
            }

    return [entry for command in commands if command.get('type', 1) == 1
            for entry in walk(command, [display_name(command)], '指令')]


def main():
    load_dotenv(ROOT / 'generator' / '.env')
    application_id, token = os.getenv('id'), os.getenv('token')
    if not application_id or not application_id.isdecimal() or not token:
        raise SystemExit('請設定 Discord 應用程式 id 與 Bot token。')
    response = requests.get(
        f'https://discord.com/api/v10/applications/{application_id}/commands',
        headers={'Authorization': f'Bot {token}'},
        timeout=10,
    )
    response.raise_for_status()
    commands = build_commands(response.json())
    target = ROOT / 'src' / 'data' / 'commands.json'
    target.write_text(json.dumps(commands, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f'已更新 {len(commands)} 個指令：{target}')


if __name__ == '__main__':
    main()
