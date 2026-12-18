/**
 * Servidor HTTP do Strapi: host, porta, URL pública e proxy.
 * PUBLIC_URL em produção cai para https://admin.hakacadeiras.com.br se vazia.
 * IS_PROXIED=true (padrão) é necessário atrás do Traefik/Cloudflare (HTTPS).
 * Variáveis: docs/09-configuracao-acessos.md
 */
import type { Core } from '@strapi/strapi';

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Server => ({
  host: env('HOST', '0.0.0.0'),
  port: env.int('PORT', 1337),
  url: env('PUBLIC_URL', env('NODE_ENV') === 'production' ? 'https://admin.hakacadeiras.com.br' : undefined),
  proxy: env.bool('IS_PROXIED', true),
  app: {
    keys: env.array('APP_KEYS')!,
  },
  webhooks: {
    populateRelations: env.bool('WEBHOOKS_POPULATE_RELATIONS', false),
  },
});

export default config;
