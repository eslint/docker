/**
 * @fileoverview Tests for the DockerFileLanguage class.
 */

import { describe, expect, it } from "vitest";
import { DockerFileLanguage } from "./docker-language.js";
import { DockerFileSourceCode } from "./docker-source-code.js";
import type { OkParseResult } from "@eslint/core";
import type { DockerfileNode } from "../types.js";

const language = new DockerFileLanguage();

describe("DockerFileLanguage", () => {
	it("should describe itself as a 1-based text language", () => {
		expect(language.fileType).toBe("text");
		expect(language.lineStart).toBe(1);
		expect(language.columnStart).toBe(1);
		expect(language.nodeTypeKey).toBe("type");
		expect(language.visitorKeys).toBeTruthy();
	});

	describe("validateLanguageOptions", () => {
		it("should accept omitted and undefined language options", () => {
			expect(() => language.validateLanguageOptions()).not.toThrow();
			expect(() =>
				language.validateLanguageOptions(undefined),
			).not.toThrow();
		});

		it("should accept an empty object", () => {
			expect(() => language.validateLanguageOptions({})).not.toThrow();
		});

		it("should ignore unknown options", () => {
			expect(() =>
				language.validateLanguageOptions({ variant: "podman" }),
			).not.toThrow();
		});
	});

	describe("parse", () => {
		it("should parse a Dockerfile into an ast with comments", () => {
			const result = language.parse({
				body: "# start\nFROM node:20\n",
				path: "Dockerfile",
				physicalPath: "Dockerfile",
				bom: false,
			});

			expect(result.ok).toBe(true);

			const okResult = result as OkParseResult<DockerfileNode>;

			expect(okResult.ast.type).toBe("Dockerfile");
			expect(okResult.ast.body).toHaveLength(1);
			expect(okResult.ast.comments).toHaveLength(1);
		});

		it("should parse malformed input without fatal errors", () => {
			const result = language.parse({
				body: "THIS IS NOT [ VALID \\ anything\n\t%%",
				path: "Dockerfile",
				physicalPath: "Dockerfile",
				bom: false,
			});

			expect(result.ok).toBe(true);
		});

		it("should report unexpected parser exceptions as errors", () => {
			const result = language.parse({
				body: null as never,
				path: "Dockerfile",
				physicalPath: "Dockerfile",
				bom: false,
			});

			expect(result.ok).toBe(false);

			if (!result.ok) {
				expect(result.errors).toHaveLength(1);
				expect(result.errors[0]).toMatchObject({ line: 1, column: 1 });
			}
		});
	});

	describe("createSourceCode", () => {
		it("should create a DockerFileSourceCode from a parse result", () => {
			const file = {
				body: "FROM node:20\n",
				path: "Dockerfile",
				physicalPath: "Dockerfile",
				bom: false,
			};
			const result = language.parse(
				file,
			) as OkParseResult<DockerfileNode>;
			const sourceCode = language.createSourceCode(file, result);

			expect(sourceCode).toBeInstanceOf(DockerFileSourceCode);
			expect(sourceCode.text).toBe(file.body);
			expect(sourceCode.ast).toBe(result.ast);
		});
	});
});
