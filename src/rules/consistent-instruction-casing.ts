/**
 * @fileoverview Rule to require instruction keywords to be written in
 * uppercase, per the Dockerfile format conventions.
 */

//------------------------------------------------------------------------------
// Imports
//------------------------------------------------------------------------------

import { INSTRUCTION_TYPES } from "../types.js";
import type {
	DockerNode,
	DockerRuleDefinition,
	DockerRuleVisitor,
	InstructionNode,
} from "../types.js";

//------------------------------------------------------------------------------
// Rule Definition
//------------------------------------------------------------------------------

const rule: DockerRuleDefinition<{ MessageIds: "expectedUppercase" }> = {
	meta: {
		type: "layout",
		languages: ["docker/dockerfile"],
		docs: {
			description: "Require instruction keywords to be uppercase",
			dialects: ["Dockerfile"],
			recommended: true,
			url: "https://github.com/eslint/docker/blob/main/docs/rules/consistent-instruction-casing.md",
		},
		fixable: "code",
		schema: [],
		messages: {
			expectedUppercase:
				"Instruction keyword '{{actual}}' should be written as '{{expected}}'.",
		},
	},

	/**
	 * Creates the rule's visitor.
	 * @param context The rule context.
	 * @returns A visitor that checks the keyword of every instruction.
	 */
	create(context) {
		const { sourceCode } = context;

		/**
		 * Reports an instruction whose keyword is not written in
		 * uppercase.
		 * @param node The instruction to check.
		 */
		function check(node: InstructionNode): void {
			// The keyword in the source is the first whitespace-delimited
			// word. Its length can differ from the normalized keyword's
			// (for example, "straße" normalizes to "STRASSE").
			const written = /^\S*/u.exec(
				sourceCode.text.slice(node.start, node.end),
			)?.[0] as string;
			const keywordEnd = node.start + written.length;

			if (written === node.keyword) {
				return;
			}

			context.report({
				loc: sourceCode.getLoc({
					start: node.start,
					end: keywordEnd,
				} as DockerNode),
				messageId: "expectedUppercase",
				data: { actual: written, expected: node.keyword },
				fix: fixer =>
					fixer.replaceTextRange(
						[node.start, keywordEnd],
						node.keyword,
					),
			});
		}

		return Object.fromEntries(
			INSTRUCTION_TYPES.map(type => [type, check]),
		) as DockerRuleVisitor;
	},
};

export default rule;
