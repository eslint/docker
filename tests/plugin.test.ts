/**
 * @fileoverview Integration tests running the plugin through the ESLint
 * Linter API with the recommended configuration.
 */

import { describe, expect, it } from "vitest";
import { Linter } from "eslint";
import { defineConfig } from "eslint/config";
import docker from "../src/index.js";

const baseConfig = {
	files: ["**/Dockerfile"],
	plugins: { docker },
	language: "docker/dockerfile",
} satisfies Linter.Config;

/**
 * Lints Dockerfile code with the plugin loaded.
 * @param code The Dockerfile code to lint.
 * @param rules The rule configuration to use. Defaults to no rules.
 * @returns The lint messages.
 */
function lint(
	code: string,
	rules: Linter.RulesRecord = {},
): Linter.LintMessage[] {
	const linter = new Linter();

	return linter.verify(
		code,
		[
			{
				...baseConfig,
				rules,
			},
		],
		"Dockerfile",
	);
}

describe("plugin integration", () => {
	it("should lint a clean Dockerfile without messages", () => {
		const messages = lint(
			[
				"FROM node:20-alpine AS base",
				"WORKDIR /app",
				"COPY package.json package-lock.json ./",
				"RUN npm ci",
				"COPY . .",
				"USER node",
				'CMD ["node", "server.js"]',
				"",
			].join("\n"),
			{
				"docker/require-image-tag": "error",
				"docker/require-absolute-workdir": "error",
				"docker/prefer-copy-over-add": "error",
				"docker/prefer-exec-form": "error",
				"docker/no-cd-in-run": "error",
			},
		);

		expect(messages).toEqual([]);
	});

	it("should report rule violations with correct positions", () => {
		const messages = lint("FROM node\n", {
			"docker/require-image-tag": "error",
		});

		expect(messages).toHaveLength(1);
		expect(messages[0]).toMatchObject({
			ruleId: "docker/require-image-tag",
			line: 1,
			column: 6,
			endLine: 1,
			endColumn: 10,
			severity: 2,
		});
	});

	it("should parse malformed input without any messages", () => {
		const messages = lint("]]] this is not really a dockerfile [[[\n");

		expect(messages).toEqual([]);
	});

	it("should run the recommended rules on malformed input", () => {
		const messages = lint(
			[
				"]]] this is not really a dockerfile [[[",
				"FROM",
				"RUN",
				"CMD [",
				'ENTRYPOINT ["unterminated',
				"WORKDIR",
				"ADD",
				"MAINTAINER",
				"",
			].join("\n"),
			docker.configs.recommended.rules,
		);

		expect(messages.filter(message => message.fatal)).toEqual([]);
		// Docker runs an incomplete JSON array as a shell command, so the
		// CMD and ENTRYPOINT lines are shell form.
		expect(messages.map(message => message.ruleId)).toEqual([
			"docker/prefer-exec-form",
			"docker/prefer-exec-form",
			"docker/no-maintainer",
		]);
	});

	it("should run multiple rules together", () => {
		const messages = lint(
			[
				"FROM ubuntu:latest",
				"MAINTAINER jane@example.com",
				"RUN sudo apt-get update && apt-get upgrade -y",
				"RUN cd /opt && make",
				"ADD src/ /app/src/",
				"WORKDIR app",
				"",
			].join("\n"),
			{
				"docker/require-image-tag": "error",
				"docker/no-maintainer": "error",
				"docker/no-sudo": "error",
				"docker/no-apt-get-upgrade": "error",
				"docker/no-cd-in-run": "error",
				"docker/prefer-copy-over-add": "error",
				"docker/require-absolute-workdir": "error",
			},
		);
		const ruleIds = new Set(messages.map(message => message.ruleId));

		expect(ruleIds).toEqual(
			new Set([
				"docker/require-image-tag",
				"docker/no-maintainer",
				"docker/no-sudo",
				"docker/no-apt-get-upgrade",
				"docker/no-cd-in-run",
				"docker/prefer-copy-over-add",
				"docker/require-absolute-workdir",
			]),
		);
	});
});

describe("recommended configuration", () => {
	// Mirrors the setup documented in the README: the recommended config
	// supplies only rules, so files and language are set by the user.
	// `npm run test:types` fails here if the plugin isn't a valid `Plugin`.
	const recommendedConfig = defineConfig([
		{
			files: [
				"**/Dockerfile",
				"**/Dockerfile.*",
				"**/*.dockerfile",
				"**/Containerfile",
			],
			plugins: { docker },
			language: "docker/dockerfile",
			extends: ["docker/recommended"],
		},
	]);

	it("should be usable with defineConfig() without type casts", () => {
		const linter = new Linter();
		const messages = linter.verify(
			"FROM node\n",
			recommendedConfig,
			"Dockerfile",
		);

		expect(
			messages.some(
				message => message.ruleId === "docker/require-image-tag",
			),
		).toBe(true);
	});

	it("should apply to Dockerfile variants", () => {
		const linter = new Linter();

		for (const filename of [
			"Dockerfile",
			"Dockerfile.dev",
			"app.dockerfile",
			"Containerfile",
			"services/api/Dockerfile",
		]) {
			const messages = linter.verify(
				"FROM node\n",
				recommendedConfig,
				filename,
			);

			// Unmatched files also produce a message ("No matching
			// configuration found"), so check for a rule diagnostic.
			expect(
				messages.map(message => message.ruleId),
				filename,
			).toContain("docker/require-image-tag");
		}
	});

	it("should not apply to other files", () => {
		const linter = new Linter();

		// Files that do not match the config's patterns fall back to the
		// default JavaScript language, so use valid JavaScript here.
		const messages = linter.verify(
			'const image = "FROM node";\n',
			recommendedConfig,
			"script.js",
		);

		expect(messages).toEqual([]);
	});

	it("should flag a Dockerfile with typical hadolint findings", () => {
		const linter = new Linter();
		const code = [
			"from ubuntu",
			"MAINTAINER jane@example.com",
			"RUN cd /tmp && sudo make",
			"CMD npm start",
			"",
		].join("\n");
		const messages = linter.verify(code, recommendedConfig, "Dockerfile");
		const ruleIds = new Set(messages.map(message => message.ruleId));

		expect(ruleIds).toContain("docker/consistent-instruction-casing");
		expect(ruleIds).toContain("docker/require-image-tag");
		expect(ruleIds).toContain("docker/no-maintainer");
		expect(ruleIds).toContain("docker/no-cd-in-run");
		expect(ruleIds).toContain("docker/no-sudo");
		expect(ruleIds).toContain("docker/prefer-exec-form");
	});
});
