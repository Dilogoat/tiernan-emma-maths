#!/usr/bin/env python3
"""Tiernan & Emma Maths — local server with shared progress API."""

import json
import os
import threading
import traceback
from datetime import datetime, timezone
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = Path(__file__).resolve().parent / 'data'
PROGRESS_FILE = DATA_DIR / 'progress.json'
SCORES_FILE = DATA_DIR / 'scores.json'
PORT = int(os.environ.get('PORT', 3000))

_file_lock = threading.Lock()
_STATIC_EXTENSIONS = (
    '.css', '.js', '.json', '.png', '.jpg', '.jpeg', '.gif', '.webp',
    '.svg', '.ico', '.woff', '.woff2', '.html',
)


def read_progress():
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    with _file_lock:
        if not PROGRESS_FILE.exists():
            return {}
        return json.loads(PROGRESS_FILE.read_text(encoding='utf-8'))


def write_progress(data):
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    with _file_lock:
        PROGRESS_FILE.write_text(json.dumps(data, indent=2), encoding='utf-8')


def read_scores():
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    with _file_lock:
        if not SCORES_FILE.exists():
            return {}
        return json.loads(SCORES_FILE.read_text(encoding='utf-8'))


def write_scores(data):
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    with _file_lock:
        SCORES_FILE.write_text(json.dumps(data, indent=2), encoding='utf-8')


def default_score():
    return {'score': 0, 'bestScore': 0, 'lastPlayed': None, 'meta': {}}


def default_player(player_id):
    return {
        'playerId': player_id,
        'totalXP': 0,
        'level': 1,
        'score': 0,
        'streak': 0,
        'bestStreak': 0,
        'badges': [],
        'unlockedSuperpowers': ['sparkle'],
        'seenQuestionIds': [],
        'categoryProgress': {},
        'lastPlayed': None,
    }


class Handler(SimpleHTTPRequestHandler):
    protocol_version = 'HTTP/1.1'
    timeout = 30

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def end_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, PUT, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.send_header('Connection', 'keep-alive')
        if self.path.startswith('/api/'):
            self.send_header('Cache-Control', 'no-store')
        elif self._is_static_asset(self.path):
            self.send_header('Cache-Control', 'public, max-age=3600')
        super().end_headers()

    def _is_static_asset(self, path):
        clean = path.split('?', 1)[0]
        return clean.endswith(_STATIC_EXTENSIONS)

    def handle_one_request(self):
        try:
            super().handle_one_request()
        except (BrokenPipeError, ConnectionResetError, ConnectionAbortedError):
            pass
        except Exception:
            self.log_error('Unhandled request error:\n%s', traceback.format_exc())
            try:
                self.send_error(500, 'Internal Server Error')
            except Exception:
                pass

    def copyfile(self, source, outputfile):
        try:
            super().copyfile(source, outputfile)
        except (BrokenPipeError, ConnectionResetError, ConnectionAbortedError):
            pass

    def do_OPTIONS(self):
        self.send_response(204)
        self.end_headers()

    def do_GET(self):
        if self.path == '/api/health':
            self._json(200, {'ok': True})
            return
        if self.path.startswith('/api/progress/'):
            try:
                player_id = unquote(self.path.split('/api/progress/')[1])
                store = read_progress()
                self._json(200, store.get(player_id, default_player(player_id)))
            except Exception:
                self.log_error('GET /api/progress failed:\n%s', traceback.format_exc())
                self._json(500, {'error': 'progress read failed'})
            return
        if self.path.startswith('/api/scores/'):
            try:
                parts = unquote(self.path[len('/api/scores/'):]).strip('/').split('/')
                store = read_scores()
                if len(parts) == 1:
                    profile_id = parts[0]
                    self._json(200, store.get(profile_id, {}))
                    return
                if len(parts) >= 2:
                    profile_id, game_id = parts[0], parts[1]
                    profile = store.get(profile_id, {})
                    self._json(200, profile.get(game_id, default_score()))
                    return
            except Exception:
                self.log_error('GET /api/scores failed:\n%s', traceback.format_exc())
                self._json(500, {'error': 'scores read failed'})
            return
        super().do_GET()

    def do_PUT(self):
        if self.path.startswith('/api/progress/'):
            try:
                player_id = unquote(self.path.split('/api/progress/')[1])
                length = int(self.headers.get('Content-Length', 0))
                body = json.loads(self.rfile.read(length).decode('utf-8'))
                body['playerId'] = player_id
                body['lastPlayed'] = datetime.now(timezone.utc).isoformat()
                store = read_progress()
                store[player_id] = body
                write_progress(store)
                self._json(200, body)
            except (json.JSONDecodeError, ValueError):
                self._json(400, {'error': 'invalid JSON'})
            except Exception:
                self.log_error('PUT /api/progress failed:\n%s', traceback.format_exc())
                self._json(500, {'error': 'progress write failed'})
            return
        if self.path.startswith('/api/scores/'):
            try:
                parts = unquote(self.path[len('/api/scores/'):]).strip('/').split('/')
                if len(parts) >= 2:
                    profile_id, game_id = parts[0], parts[1]
                    length = int(self.headers.get('Content-Length', 0))
                    body = json.loads(self.rfile.read(length).decode('utf-8'))
                    body['lastPlayed'] = datetime.now(timezone.utc).isoformat()
                    store = read_scores()
                    if profile_id not in store:
                        store[profile_id] = {}
                    existing = store[profile_id].get(game_id, default_score())
                    body['bestScore'] = max(
                        existing.get('bestScore', 0),
                        body.get('score', 0),
                        body.get('bestScore', 0),
                    )
                    store[profile_id][game_id] = body
                    write_scores(store)
                    self._json(200, body)
                    return
            except (json.JSONDecodeError, ValueError):
                self._json(400, {'error': 'invalid JSON'})
            except Exception:
                self.log_error('PUT /api/scores failed:\n%s', traceback.format_exc())
                self._json(500, {'error': 'scores write failed'})
            return
        self.send_error(404)

    def _json(self, code, payload):
        data = json.dumps(payload).encode('utf-8')
        self.send_response(code)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Content-Length', str(len(data)))
        self.end_headers()
        try:
            self.wfile.write(data)
        except (BrokenPipeError, ConnectionResetError, ConnectionAbortedError):
            pass

    def log_message(self, fmt, *args):
        try:
            msg = str(args[0]) if args else ''
            if '/api/' in msg or ' 404 ' in msg or ' 500 ' in msg:
                super().log_message(fmt, *args)
        except Exception:
            pass


class Server(ThreadingHTTPServer):
    daemon_threads = True
    allow_reuse_address = True

    def handle_error(self, request, client_address):
        exc = traceback.format_exc()
        if 'BrokenPipeError' in exc or 'ConnectionResetError' in exc:
            return
        print(f'Error from {client_address[0]}:{client_address[1]}:\n{exc}')


if __name__ == '__main__':
    server = Server(('0.0.0.0', PORT), Handler)
    server.timeout = 30
    print(f'Tiernan & Emma Maths running at http://0.0.0.0:{PORT}')
    print(f'Serving from: {ROOT}')
    print('Threaded server — LAN devices can load hub assets in parallel.')
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print('\nShutting down.')
        server.shutdown()
