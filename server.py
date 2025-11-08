#!/usr/bin/env python3
"""
Serveur backend pour vérifier l'état des domaines
"""
from http.server import HTTPServer, BaseHTTPRequestHandler
import json
import urllib.request
import ssl
import time
from urllib.parse import urlparse

class DomainStatusHandler(BaseHTTPRequestHandler):

    def do_GET(self):
        if self.path == '/api/status':
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()

            # Domaines à vérifier
            domains = [
                'ohappyclub.fr',
                'google.com',
                'deathfight.fr',
                'fhdkzkzjfu.fr'
            ]

            results = []
            for domain in domains:
                status = self.check_domain(domain)
                results.append(status)

            self.wfile.write(json.dumps(results).encode())

        elif self.path == '/' or self.path == '/index.html':
            # Servir la page HTML
            self.send_response(200)
            self.send_header('Content-type', 'text/html; charset=utf-8')
            self.end_headers()

            with open('domain-status.html', 'rb') as f:
                self.wfile.write(f.read())

        else:
            self.send_response(404)
            self.end_headers()

    def check_domain(self, domain):
        """
        Vérifie l'état d'un domaine
        Retourne: { domain, status, response_time }
        status: 'online' (vert), 'slow' (orange), 'offline' (rouge)
        """
        url = f'https://{domain}'

        try:
            # Créer un contexte SSL qui n'est pas trop strict
            ctx = ssl.create_default_context()
            ctx.check_hostname = False
            ctx.verify_mode = ssl.CERT_NONE

            start_time = time.time()

            # Faire une requête HEAD pour être rapide
            req = urllib.request.Request(url, method='HEAD')
            req.add_header('User-Agent', 'Mozilla/5.0 (Domain Status Checker)')

            with urllib.request.urlopen(req, timeout=10, context=ctx) as response:
                response_time = (time.time() - start_time) * 1000  # en ms

                # Déterminer le statut
                if response_time < 500:
                    status = 'online'
                elif response_time < 2000:
                    status = 'slow'
                else:
                    status = 'slow'

                return {
                    'domain': domain,
                    'status': status,
                    'response_time': round(response_time, 2),
                    'http_code': response.status
                }

        except urllib.error.HTTPError as e:
            # Le serveur répond mais avec une erreur HTTP
            response_time = (time.time() - start_time) * 1000
            if e.code >= 500:
                status = 'offline'
            else:
                status = 'slow' if response_time > 500 else 'online'

            return {
                'domain': domain,
                'status': status,
                'response_time': round(response_time, 2),
                'http_code': e.code
            }

        except Exception as e:
            # Erreur de connexion ou timeout
            return {
                'domain': domain,
                'status': 'offline',
                'response_time': None,
                'error': str(e)
            }

    def log_message(self, format, *args):
        # Désactiver les logs par défaut pour garder la console propre
        pass

def run_server(port=8000):
    server_address = ('', port)
    httpd = HTTPServer(server_address, DomainStatusHandler)
    print(f'🚀 Serveur démarré sur http://localhost:{port}')
    print(f'📊 Ouvrez http://localhost:{port} dans votre navigateur')
    httpd.serve_forever()

if __name__ == '__main__':
    run_server()
