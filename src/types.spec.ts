/**
 * @fileoverview Type-level tests for the syntax tree definitions.
 */

import { describe, expect, expectTypeOf, it } from "vitest";
import { INSTRUCTION_TYPES } from "./types.js";
import type {
	DockerNode,
	DockerRuleDefinition,
	DockerRuleVisitor,
	DockerfileNode,
	FlagNode,
	FromInstructionNode,
	InstructionNode,
	RunInstructionNode,
	ShellFormNode,
} from "./types.js";

describe("types", () => {
	it("should type Dockerfile nodes", () => {
		const dockerfile: DockerfileNode = {
			type: "Dockerfile",
			start: 0,
			end: 0,
			body: [],
			comments: [],
			directives: [],
		};

		expectTypeOf(dockerfile.type).toEqualTypeOf<"Dockerfile">();
		expectTypeOf(dockerfile.body).toEqualTypeOf<InstructionNode[]>();
		expectTypeOf(dockerfile).toExtend<DockerNode>();
	});

	it("should type FROM nodes as instructions", () => {
		expectTypeOf<FromInstructionNode>().toExtend<InstructionNode>();
		expectTypeOf<FromInstructionNode["keyword"]>().toEqualTypeOf<"FROM">();
	});

	it("should discriminate command bodies by type", () => {
		const shellForm = {
			type: "ShellForm",
			start: 0,
			end: 1,
			arguments: [],
		} satisfies ShellFormNode;

		expectTypeOf(shellForm).toExtend<ShellFormNode>();
	});

	it("should type rule definitions", () => {
		expectTypeOf<
			DockerRuleDefinition<{ MessageIds: "oops" }>
		>().toHaveProperty("create");
	});

	it("should allow selectors as visitor keys", () => {
		const visitor = {
			RunInstruction(node) {
				expectTypeOf(node).toEqualTypeOf<RunInstructionNode>();
			},
			"RunInstruction:exit"(node) {
				expectTypeOf(node).toEqualTypeOf<RunInstructionNode>();
			},
			"RunInstruction > ShellForm"(node: ShellFormNode) {
				expectTypeOf(node).toEqualTypeOf<ShellFormNode>();
			},
			"Flag[name='platform']:exit"(node: FlagNode) {
				expectTypeOf(node).toEqualTypeOf<FlagNode>();
			},
		} satisfies DockerRuleVisitor;

		expectTypeOf(visitor).toExtend<DockerRuleVisitor>();
	});

	it("should list every instruction node type exactly once", () => {
		expect(INSTRUCTION_TYPES).toHaveLength(new Set(INSTRUCTION_TYPES).size);
		expect(INSTRUCTION_TYPES).toContain("FromInstruction");
		expect(INSTRUCTION_TYPES).toContain("GenericInstruction");
		expect(
			INSTRUCTION_TYPES.every(type => type.endsWith("Instruction")),
		).toBe(true);
	});

	it("should not declare visitors for untraversed nodes", () => {
		type DeclaredVisitors = {
			[
				Key in keyof DockerRuleVisitor as string extends Key
					? never
					: Key
			]: DockerRuleVisitor[Key];
		};

		expectTypeOf<DeclaredVisitors>().toHaveProperty("Dockerfile");
		expectTypeOf<DeclaredVisitors>().not.toHaveProperty("Comment");
		expectTypeOf<DeclaredVisitors>().not.toHaveProperty("ParserDirective");
	});
});
