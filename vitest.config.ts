import { AgentPlugin } from "@vitest-agent/plugin";
import type { TestProjectInlineConfiguration } from "vitest/config";
import { configDefaults, defineConfig } from "vitest/config";

const pkg = (name: string, dir: string): TestProjectInlineConfiguration => ({
	extends: true,
	test: {
		name,
		environment: "node",
		include: [`${dir}/__test__/**/*.{test,spec}.{ts,tsx,js,jsx}`],
		exclude: [...configDefaults.exclude, `${dir}/__test__/{fixtures,snapshots,utils}/**`],
	},
});

export default defineConfig({
	plugins: [
		AgentPlugin({
			console: {
				human: "stream",
				agent: "agent",
			},
			coverageTargets: {
				lines: 70,
				functions: 70,
				statements: 70,
				branches: 65,
			},
		}),
	],
	test: {
		projects: [
			pkg("@submodules/cli", "packages/cli"),
			pkg("@submodules/effects", "packages/effects"),
			pkg("@submodules/mcp", "packages/mcp"),
		],
		tags: [...AgentPlugin.TAGS],
		pool: "forks",
		globalSetup: ["vitest.setup.ts"],
		coverage: {
			provider: "v8",
			exclude: [],
		},
	},
});
