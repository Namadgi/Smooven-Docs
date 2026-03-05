// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	site: 'https://docs.smooven.io',
	integrations: [
		starlight({
			title: 'Smooven Docs',
			logo: {
				light: './src/assets/smooven-logo-light.svg',
				dark: './src/assets/smooven-logo-dark.svg',
				replacesTitle: true,
			},
			customCss: ['./src/styles/custom.css'],
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/Namadgi' },
				{ icon: 'x.com', label: 'X', href: 'https://x.com/smooven_io' },
			],
			editLink: {
				baseUrl: 'https://github.com/Namadgi/Smooven-Docs/edit/main/',
			},
			sidebar: [
				{
					label: 'Getting Started',
					items: [
						{ label: 'Overview', slug: 'getting-started/overview' },
						{ label: 'Quickstart', slug: 'getting-started/quickstart' },
						{ label: 'Authentication', slug: 'getting-started/authentication' },
					],
				},
				{
					label: 'Channels',
					items: [
						{ label: 'SMS', slug: 'channels/sms' },
						{ label: 'RCS', slug: 'channels/rcs' },
						{ label: 'Push Notifications', slug: 'channels/push-notifications' },
						{ label: 'Email', slug: 'channels/email' },
						{ label: 'In-App Messaging', slug: 'channels/in-app' },
					],
				},
				{
					label: 'Agent Protocol',
					items: [
						{ label: 'Overview', slug: 'agent-protocol/overview' },
						{ label: 'Intent-Based Notifications', slug: 'agent-protocol/intent-based' },
						{ label: 'Status Callbacks', slug: 'agent-protocol/callbacks' },
					],
				},
				{
					label: 'API Reference',
					items: [
						{ label: '/notify', slug: 'api-reference/notify' },
						{ label: '/players', slug: 'api-reference/players' },
						{ label: '/templates', slug: 'api-reference/templates' },
						{ label: '/status', slug: 'api-reference/status' },
					],
				},
				{
					label: 'Security',
					items: [
						{ label: 'Dual-Key Authentication', slug: 'security/dual-key' },
						{ label: 'Quantum-Safe Encryption', slug: 'security/quantum-safe' },
					],
				},
				{
					label: 'Guides',
					items: [
						{ label: 'Smart Routing', slug: 'guides/smart-routing' },
						{ label: 'Webhooks', slug: 'guides/webhooks' },
						{ label: 'Migration', slug: 'guides/migration' },
					],
				},
			],
		}),
	],
});
