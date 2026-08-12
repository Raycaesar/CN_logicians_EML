// Bounded Ladd-Franklin exclusion/antilogism explorer.
(function (root, factory) {
    'use strict';

    const api = factory();
    if (typeof module === 'object' && module.exports) {
        module.exports = api;
    }
    if (root) {
        root.FranklinExplorer = api;
    }
}(typeof globalThis !== 'undefined' ? globalThis : this, function () {
    'use strict';

    const TERMS = Object.freeze(['S', 'P', 'M']);
    const RELATIONS = Object.freeze(['EXCL', 'OVERLAP']);
    const TYPE_ORDER = Object.freeze([
        '000', '001', '010', '011', '100', '101', '110', '111'
    ]);
    const RULES = Object.freeze({
        R1: 'LF-R1',
        R2: 'LF-R2',
        R3: 'LF-R3',
        R4: 'LF-R4',
        R5: 'LF-R5',
        R6: 'LF-R6',
        R7: 'LF-R7',
        R8: 'LF-R8',
        R9: 'LF-R9',
        R10: 'LF-R10'
    });

    const FORM_MAP = Object.freeze({
        NO_A_B: Object.freeze({ relation: 'EXCL', leftNegated: false, rightNegated: false }),
        SOME_A_B: Object.freeze({ relation: 'OVERLAP', leftNegated: false, rightNegated: false }),
        ALL_A_B: Object.freeze({ relation: 'EXCL', leftNegated: false, rightNegated: true }),
        SOME_A_NOT_B: Object.freeze({ relation: 'OVERLAP', leftNegated: false, rightNegated: true }),
        A_INCLUDES_ALL_B: Object.freeze({ relation: 'EXCL', leftNegated: true, rightNegated: false }),
        A_NOT_INCLUDE_ALL_B: Object.freeze({ relation: 'OVERLAP', leftNegated: true, rightNegated: false }),
        NOTHING_BESIDES_A_B: Object.freeze({ relation: 'EXCL', leftNegated: true, rightNegated: true }),
        SOMETHING_BESIDES_A_B: Object.freeze({ relation: 'OVERLAP', leftNegated: true, rightNegated: true })
    });

    const SOURCE_DETAILS = Object.freeze({
        'A-P1': 'Christine Ladd (1883), pp. 25–26, 37–41',
        'A-P2': 'Christine Ladd-Franklin (1912), pp. 647–649',
        'A-P3': 'Eugene Shen (1927), record and first-page preview only',
        'A-P4': 'Christine Ladd-Franklin (1928), record and limited preview only',
        'A-S1': 'I. Susan Russinoff (1999)',
        'A-S4': 'Roy T. Cook (2025), pp. 366–395'
    });

    function literal(term, negated) {
        return { term, negated: Boolean(negated) };
    }

    function statement(relation, leftTerm, leftNegated, rightTerm, rightNegated) {
        return {
            relation,
            left: literal(leftTerm, leftNegated),
            right: literal(rightTerm, rightNegated)
        };
    }

    function clone(value) {
        if (value === undefined) {
            return undefined;
        }
        return JSON.parse(JSON.stringify(value));
    }

    function validateLiteral(value, path) {
        const errors = [];
        if (!value || typeof value !== 'object' || Array.isArray(value)) {
            return [{ path, code: 'MISSING_LITERAL' }];
        }
        if (!TERMS.includes(value.term)) {
            errors.push({ path: `${path}.term`, code: 'UNKNOWN_TERM', value: value.term });
        }
        if (typeof value.negated !== 'boolean') {
            errors.push({ path: `${path}.negated`, code: 'INVALID_NEGATION' });
        }
        return errors;
    }

    function validateStatement(value, path) {
        const field = path || 'statement';
        const errors = [];
        if (!value || typeof value !== 'object' || Array.isArray(value)) {
            return { ok: false, errors: [{ path: field, code: 'MISSING_STATEMENT' }] };
        }
        if (!RELATIONS.includes(value.relation)) {
            errors.push({ path: `${field}.relation`, code: 'UNKNOWN_RELATION', value: value.relation });
        }
        errors.push(...validateLiteral(value.left, `${field}.left`));
        errors.push(...validateLiteral(value.right, `${field}.right`));
        return { ok: errors.length === 0, errors };
    }

    function validateInput(input) {
        const errors = [];
        if (!input || typeof input !== 'object' || Array.isArray(input)) {
            return { ok: false, errors: [{ path: 'input', code: 'MISSING_INPUT' }] };
        }

        if (input.mode === 'argument') {
            if (!Array.isArray(input.premises) || input.premises.length !== 2) {
                errors.push({ path: 'premises', code: 'WRONG_PREMISE_COUNT' });
            } else {
                input.premises.forEach((item, index) => {
                    errors.push(...validateStatement(item, `premises[${index}]`).errors);
                });
            }
            errors.push(...validateStatement(input.conclusion, 'conclusion').errors);
        } else if (input.mode === 'triad') {
            if (!Array.isArray(input.statements) || input.statements.length !== 3) {
                errors.push({ path: 'statements', code: 'WRONG_TRIAD_COUNT' });
            } else {
                input.statements.forEach((item, index) => {
                    const result = validateStatement(item, `statements[${index}]`);
                    errors.push(...result.errors);
                    if (result.ok && item.left.term === item.right.term) {
                        errors.push({
                            path: `statements[${index}]`,
                            code: 'REPEATED_BASE_TERM'
                        });
                    }
                });
            }
            if (!(input.targetIndex === null || [0, 1, 2].includes(input.targetIndex))) {
                errors.push({ path: 'targetIndex', code: 'IMPOSSIBLE_TARGET' });
            }
        } else {
            errors.push({ path: 'mode', code: 'UNKNOWN_MODE', value: input.mode });
        }

        return { ok: errors.length === 0, errors };
    }

    function encodeCategorical(form, leftTerm, rightTerm) {
        const mapping = FORM_MAP[form];
        if (!mapping) {
            return { ok: false, status: 'INPUT_ERROR', errors: [{ path: 'form', code: 'UNKNOWN_FORM' }] };
        }
        if (!TERMS.includes(leftTerm) || !TERMS.includes(rightTerm)) {
            return { ok: false, status: 'INPUT_ERROR', errors: [{ path: 'terms', code: 'UNKNOWN_TERM' }] };
        }
        return {
            ok: true,
            status: 'NORMALIZED',
            statement: statement(
                mapping.relation,
                leftTerm,
                mapping.leftNegated,
                rightTerm,
                mapping.rightNegated
            ),
            ruleTrace: [RULES.R1]
        };
    }

    function normalizedLiteral(value) {
        return `${value.negated ? '~' : ''}${value.term}`;
    }

    function normalizedText(value) {
        const validation = validateStatement(value);
        if (!validation.ok) {
            return '';
        }
        const relation = value.relation === 'EXCL' ? 'E' : 'O';
        return `${relation}(${normalizedLiteral(value.left)},${normalizedLiteral(value.right)})`;
    }

    function historicalLiteral(value) {
        return `${value.term}${value.negated ? '\u0305' : ''}`;
    }

    function historicalText(value) {
        const validation = validateStatement(value);
        if (!validation.ok) {
            return '';
        }
        const copula = value.relation === 'EXCL' ? '∨\u0305' : '∨';
        return `${historicalLiteral(value.left)} ${copula} ${historicalLiteral(value.right)}`;
    }

    function historicalAccessibleText(value, language) {
        if (!validateStatement(value).ok) {
            return '';
        }
        const spokenLiteral = (item) => {
            if (!item.negated) {
                return item.term;
            }
            return language === 'en' ? `${item.term} complement` : `${item.term} 的补集`;
        };
        const relation = value.relation === 'EXCL'
            ? (language === 'en' ? 'overlined wedge, exclusion' : '上划楔号，排除关系')
            : (language === 'en' ? 'plain wedge, incomplete exclusion or overlap relation' : '普通楔号，不完全排除或重叠关系');
        return `${spokenLiteral(value.left)}; ${relation}; ${spokenLiteral(value.right)}`;
    }

    function setLiteralText(value) {
        return value.negated ? `(U \\ ${value.term})` : value.term;
    }

    function setNormalization(value) {
        const validation = validateStatement(value);
        if (!validation.ok) {
            return '';
        }

        const left = value.left;
        const right = value.right;
        if (left.term !== right.term) {
            if (!left.negated && !right.negated) {
                return `${left.term} ∩ ${right.term} ${value.relation === 'EXCL' ? '= ∅' : '≠ ∅'}`;
            }
            if (!left.negated && right.negated) {
                return value.relation === 'EXCL'
                    ? `${left.term} ⊆ ${right.term}`
                    : `${left.term} \\ ${right.term} ≠ ∅`;
            }
            if (left.negated && !right.negated) {
                return value.relation === 'EXCL'
                    ? `${right.term} ⊆ ${left.term}`
                    : `${right.term} \\ ${left.term} ≠ ∅`;
            }
            if (left.negated && right.negated) {
                return value.relation === 'EXCL'
                    ? `U ⊆ ${left.term} ∪ ${right.term}`
                    : `U \\ (${left.term} ∪ ${right.term}) ≠ ∅`;
            }
        }

        const comparison = value.relation === 'EXCL' ? '= ∅' : '≠ ∅';
        return `${setLiteralText(left)} ∩ ${setLiteralText(right)} ${comparison}`;
    }

    function sourcePhrase(value, language) {
        const validation = validateStatement(value);
        if (!validation.ok) {
            return '';
        }
        const a = value.left.term;
        const b = value.right.term;
        const key = `${value.relation}:${Number(value.left.negated)}:${Number(value.right.negated)}`;
        const phrases = language === 'en' ? {
            'EXCL:0:0': `No ${a} is ${b}`,
            'OVERLAP:0:0': `Some ${a} is ${b}`,
            'EXCL:0:1': `All ${a} is ${b}`,
            'OVERLAP:0:1': `Some ${a} is not ${b}`,
            'EXCL:1:0': `${a} includes all ${b}`,
            'OVERLAP:1:0': `${a} does not include all ${b}`,
            'EXCL:1:1': `There is nothing besides ${a} and ${b}`,
            'OVERLAP:1:1': `There is something besides ${a} and ${b}`
        } : {
            'EXCL:0:0': `没有 ${a} 是 ${b}`,
            'OVERLAP:0:0': `有些 ${a} 是 ${b}`,
            'EXCL:0:1': `所有 ${a} 都是 ${b}`,
            'OVERLAP:0:1': `有些 ${a} 不是 ${b}`,
            'EXCL:1:0': `${a} 包含所有 ${b}`,
            'OVERLAP:1:0': `${a} 不包含所有 ${b}`,
            'EXCL:1:1': `除 ${a} 与 ${b} 外别无他物`,
            'OVERLAP:1:1': `除 ${a} 与 ${b} 外尚有他物`
        };
        return phrases[key];
    }

    function contradict(value) {
        const validation = validateStatement(value);
        if (!validation.ok) {
            return { ok: false, status: 'INPUT_ERROR', errors: validation.errors };
        }
        const output = clone(value);
        output.relation = value.relation === 'EXCL' ? 'OVERLAP' : 'EXCL';
        return { ok: true, statement: output, ruleTrace: [RULES.R4] };
    }

    function swapRelation(value) {
        const validation = validateStatement(value);
        if (!validation.ok) {
            return { ok: false, status: 'INPUT_ERROR', errors: validation.errors };
        }
        return {
            ok: true,
            statement: {
                relation: value.relation,
                left: clone(value.right),
                right: clone(value.left)
            },
            ruleTrace: [RULES.R6]
        };
    }

    function argumentToTriad(input) {
        const validation = validateInput(input);
        if (!validation.ok || input.mode !== 'argument') {
            return { ok: false, status: 'INPUT_ERROR', errors: validation.errors };
        }
        const negatedConclusion = contradict(input.conclusion).statement;
        return {
            ok: true,
            statements: [clone(input.premises[0]), clone(input.premises[1]), negatedConclusion],
            sourceIndices: ['premise-1', 'premise-2', 'contradicted-conclusion'],
            targetIndex: 2,
            ruleTrace: [RULES.R5]
        };
    }

    function reorderTriad(statements, order) {
        if (!Array.isArray(statements) || statements.length !== 3
            || !Array.isArray(order) || order.length !== 3
            || new Set(order).size !== 3 || order.some((value) => ![0, 1, 2].includes(value))) {
            return { ok: false, status: 'INPUT_ERROR', errors: [{ path: 'order', code: 'INVALID_PERMUTATION' }] };
        }
        const errors = statements.flatMap((item, index) => (
            validateStatement(item, `statements[${index}]`).errors
        ));
        if (errors.length) {
            return { ok: false, status: 'INPUT_ERROR', errors };
        }
        return {
            ok: true,
            statements: order.map((index) => clone(statements[index])),
            sourceIndices: order.slice(),
            ruleTrace: [RULES.R7]
        };
    }

    function occurrences(statements, term) {
        const result = [];
        statements.forEach((item, statementIndex) => {
            ['left', 'right'].forEach((side) => {
                if (item[side].term === term) {
                    result.push({
                        statementIndex,
                        side,
                        relation: item.relation,
                        negated: item[side].negated
                    });
                }
            });
        });
        return result;
    }

    function matchAntilogism(statements) {
        const syntaxErrors = [];
        if (!Array.isArray(statements) || statements.length !== 3) {
            return {
                ok: false,
                passed: false,
                errors: [{ path: 'statements', code: 'WRONG_TRIAD_COUNT' }],
                conditions: [],
                ruleTrace: [RULES.R8]
            };
        }
        statements.forEach((item, index) => {
            syntaxErrors.push(...validateStatement(item, `statements[${index}]`).errors);
        });
        if (syntaxErrors.length) {
            return { ok: false, passed: false, errors: syntaxErrors, conditions: [], ruleTrace: [RULES.R8] };
        }

        const exclusions = statements
            .map((item, index) => ({ item, index }))
            .filter(({ item }) => item.relation === 'EXCL');
        const overlaps = statements
            .map((item, index) => ({ item, index }))
            .filter(({ item }) => item.relation === 'OVERLAP');
        const baseTerms = Array.from(new Set(statements.flatMap((item) => [item.left.term, item.right.term]))).sort();
        const distinctInside = statements.every((item) => item.left.term !== item.right.term);
        const pairs = statements.map((item) => [item.left.term, item.right.term].sort().join('-'));
        const occurrenceCounts = Object.fromEntries(baseTerms.map((term) => [term, occurrences(statements, term).length]));
        const triangle = new Set(pairs).size === 3
            && baseTerms.length === 3
            && baseTerms.every((term) => occurrenceCounts[term] === 2);

        let commonExclusionTerm = null;
        let commonPolarities = [];
        if (exclusions.length === 2) {
            const firstTerms = new Set([exclusions[0].item.left.term, exclusions[0].item.right.term]);
            const shared = [exclusions[1].item.left.term, exclusions[1].item.right.term]
                .filter((term) => firstTerms.has(term));
            if (shared.length === 1) {
                commonExclusionTerm = shared[0];
                commonPolarities = exclusions.map(({ item }) => (
                    item.left.term === commonExclusionTerm ? item.left.negated : item.right.negated
                ));
            }
        }
        const oppositeCommon = Boolean(commonExclusionTerm)
            && commonPolarities.length === 2
            && commonPolarities[0] !== commonPolarities[1];

        const otherTerms = baseTerms.filter((term) => term !== commonExclusionTerm);
        const otherTermTrace = otherTerms.map((term) => {
            const termOccurrences = occurrences(statements, term);
            const exclusionOccurrence = termOccurrences.find((item) => item.relation === 'EXCL');
            const overlapOccurrence = termOccurrences.find((item) => item.relation === 'OVERLAP');
            return {
                term,
                hasOneOfEach: termOccurrences.length === 2
                    && termOccurrences.filter((item) => item.relation === 'EXCL').length === 1
                    && termOccurrences.filter((item) => item.relation === 'OVERLAP').length === 1,
                exclusionNegated: exclusionOccurrence ? exclusionOccurrence.negated : null,
                overlapNegated: overlapOccurrence ? overlapOccurrence.negated : null,
                samePolarity: Boolean(exclusionOccurrence && overlapOccurrence)
                    && exclusionOccurrence.negated === overlapOccurrence.negated
            };
        });
        const otherTermsAgree = otherTerms.length === 2
            && otherTermTrace.every((item) => item.hasOneOfEach && item.samePolarity);

        const conditions = [
            {
                id: 'RELATION_COUNT',
                passed: exclusions.length === 2 && overlaps.length === 1,
                actual: { exclusions: exclusions.length, overlaps: overlaps.length }
            },
            { id: 'THREE_BASE_TERMS', passed: baseTerms.length === 3, actual: baseTerms },
            { id: 'DISTINCT_TERMS_PER_STATEMENT', passed: distinctInside, actual: pairs },
            {
                id: 'TRIANGLE',
                passed: triangle,
                actual: { pairs, occurrenceCounts }
            },
            {
                id: 'COMMON_EXCLUSION_OPPOSITE',
                passed: oppositeCommon,
                actual: { term: commonExclusionTerm, polarities: commonPolarities }
            },
            {
                id: 'OTHER_TERMS_SAME_POLARITY',
                passed: otherTermsAgree,
                actual: otherTermTrace
            }
        ];

        return {
            ok: true,
            passed: conditions.every((condition) => condition.passed),
            conditions,
            commonExclusionTerm,
            commonPolarities,
            otherTermTrace,
            ruleTrace: [RULES.R8]
        };
    }

    function membership(type, term) {
        const index = TERMS.indexOf(term);
        return type[index] === '1';
    }

    function literalTruth(value, type) {
        const base = membership(type, value.term);
        return value.negated ? !base : base;
    }

    function statementTruth(value, model) {
        const witnesses = model.filter((type) => (
            literalTruth(value.left, type) && literalTruth(value.right, type)
        ));
        return value.relation === 'EXCL' ? witnesses.length === 0 : witnesses.length > 0;
    }

    function enumerateModels() {
        const models = [];
        for (let mask = 1; mask < 256; mask += 1) {
            const model = [];
            TYPE_ORDER.forEach((type, index) => {
                if ((mask & (1 << index)) !== 0) {
                    model.push(type);
                }
            });
            models.push(model);
        }
        return models;
    }

    const MODELS = Object.freeze(enumerateModels().map((model) => Object.freeze(model)));

    function auditArgument(premises, conclusion) {
        const errors = [];
        if (!Array.isArray(premises) || premises.length !== 2) {
            errors.push({ path: 'premises', code: 'WRONG_PREMISE_COUNT' });
        } else {
            premises.forEach((item, index) => {
                errors.push(...validateStatement(item, `premises[${index}]`).errors);
            });
        }
        errors.push(...validateStatement(conclusion, 'conclusion').errors);
        if (errors.length) {
            return { ok: false, status: 'INPUT_ERROR', errors, ruleTrace: [RULES.R10] };
        }

        const countermodel = MODELS.find((model) => (
            premises.every((item) => statementTruth(item, model))
            && !statementTruth(conclusion, model)
        ));
        return {
            ok: true,
            entailed: !countermodel,
            countermodel: countermodel ? countermodel.slice() : null,
            modelsChecked: 255,
            ruleTrace: [RULES.R10]
        };
    }

    function auditTriad(statements) {
        const errors = [];
        if (!Array.isArray(statements) || statements.length !== 3) {
            errors.push({ path: 'statements', code: 'WRONG_TRIAD_COUNT' });
        } else {
            statements.forEach((item, index) => {
                errors.push(...validateStatement(item, `statements[${index}]`).errors);
            });
        }
        if (errors.length) {
            return { ok: false, status: 'INPUT_ERROR', errors, ruleTrace: [RULES.R10] };
        }
        const model = MODELS.find((candidate) => statements.every((item) => statementTruth(item, candidate)));
        return {
            ok: true,
            jointlySatisfiable: Boolean(model),
            model: model ? model.slice() : null,
            modelsChecked: 255,
            ruleTrace: [RULES.R10]
        };
    }

    function deriveTarget(statements, targetIndex, match) {
        const template = match || matchAntilogism(statements);
        if (!template.ok || !template.passed) {
            return { ok: false, status: 'INPUT_ERROR', errors: [{ path: 'triad', code: 'UNCONFIRMED_ANTILOGISM' }] };
        }
        if (![0, 1, 2].includes(targetIndex)) {
            return { ok: false, status: 'INPUT_ERROR', errors: [{ path: 'targetIndex', code: 'IMPOSSIBLE_TARGET' }] };
        }
        return {
            ok: true,
            retained: statements.filter((item, index) => index !== targetIndex).map(clone),
            selected: clone(statements[targetIndex]),
            conclusion: contradict(statements[targetIndex]).statement,
            targetIndex,
            ruleTrace: [RULES.R9]
        };
    }

    function normalizationViews(value, language) {
        return {
            sourcePhrase: sourcePhrase(value, language || 'en'),
            historical: historicalText(value),
            historicalAccessible: historicalAccessibleText(value, language || 'en'),
            normalized: normalizedText(value),
            set: setNormalization(value)
        };
    }

    function inputStatements(input) {
        return input.mode === 'argument'
            ? [input.premises[0], input.premises[1], input.conclusion]
            : input.statements;
    }

    function inputErrorAnalysis(input, validation) {
        return {
            status: 'INPUT_ERROR',
            input: clone(input),
            errors: validation.errors,
            ruleTrace: [],
            steps: [{ id: 'input-error', rules: [], sources: [], layer: 'error' }]
        };
    }

    function buildSteps(mode, match, audit, derivation, guided) {
        const steps = [{
            id: 'normalization',
            rules: guided ? [RULES.R1, RULES.R2, RULES.R3] : [RULES.R2, RULES.R3],
            sources: ['A-P1', 'A-S1', 'A-S4'],
            layer: 'normalization'
        }];
        if (mode === 'argument') {
            steps.push({
                id: 'argument-to-triad',
                rules: [RULES.R5],
                sources: ['A-P1'],
                layer: 'historical'
            });
        }
        steps.push({
            id: 'template-match',
            rules: [RULES.R8],
            sources: ['A-P1'],
            layer: 'historical',
            conditions: clone(match.conditions)
        });
        if (derivation && derivation.ok) {
            steps.push({
                id: 'target-derive',
                rules: [RULES.R9],
                sources: ['A-P1', 'A-P2'],
                layer: 'historical'
            });
        }
        steps.push({
            id: 'semantic-audit',
            rules: [RULES.R10],
            sources: ['A-S1', 'A-S4'],
            layer: 'semantic',
            audit: clone(audit)
        });
        steps.push({ id: 'diagnosis', rules: [], sources: [], layer: 'result' });
        return steps;
    }

    function analyzeArgument(input, options) {
        const settings = options || {};
        const validation = validateInput(input);
        if (!validation.ok || input.mode !== 'argument') {
            return inputErrorAnalysis(input, validation);
        }
        const conversion = argumentToTriad(input);
        const match = matchAntilogism(conversion.statements);
        const audit = auditArgument(input.premises, input.conclusion);
        const candidateDerivation = match.passed && settings.deriveTarget !== false
            ? deriveTarget(conversion.statements, 2, match)
            : null;
        let status;
        if (match.passed && !audit.entailed) {
            status = 'INTERNAL_INVARIANT_FAILURE';
        } else if (match.passed) {
            status = 'LF_VALID_ARGUMENT';
        } else if (!audit.entailed) {
            status = 'COUNTERMODEL_FOUND';
        } else {
            status = 'OUTSIDE_LF_SCOPE';
        }
        const derivation = status === 'INTERNAL_INVARIANT_FAILURE'
            ? null
            : candidateDerivation;
        const ruleTrace = [];
        if (settings.guided) {
            ruleTrace.push(RULES.R1);
        }
        ruleTrace.push(RULES.R5, RULES.R8);
        if (derivation && derivation.ok) {
            ruleTrace.push(RULES.R9);
        }
        ruleTrace.push(RULES.R10);
        return {
            status,
            input: clone(input),
            triad: conversion.statements,
            sourceIndices: conversion.sourceIndices,
            match,
            derivation,
            audit,
            ruleTrace,
            errors: [],
            steps: buildSteps('argument', match, audit, derivation, settings.guided)
        };
    }

    function analyzeTriad(input, options) {
        const settings = options || {};
        const validation = validateInput(input);
        if (!validation.ok || input.mode !== 'triad') {
            return inputErrorAnalysis(input, validation);
        }
        const match = matchAntilogism(input.statements);
        const audit = auditTriad(input.statements);
        const candidateDerivation = match.passed && input.targetIndex !== null
            ? deriveTarget(input.statements, input.targetIndex, match)
            : null;
        let status;
        if (match.passed && audit.jointlySatisfiable) {
            status = 'INTERNAL_INVARIANT_FAILURE';
        } else if (match.passed) {
            status = 'LF_ANTILOGISM';
        } else {
            status = 'NOT_LF_ANTILOGISM';
        }
        const derivation = status === 'INTERNAL_INVARIANT_FAILURE'
            ? null
            : candidateDerivation;
        const ruleTrace = [];
        if (settings.guided) {
            ruleTrace.push(RULES.R1);
        }
        ruleTrace.push(RULES.R8, RULES.R10);
        return {
            status,
            input: clone(input),
            triad: clone(input.statements),
            match,
            derivation,
            audit,
            ruleTrace,
            errors: [],
            steps: buildSteps('triad', match, audit, derivation, settings.guided)
        };
    }

    function analyze(input, options) {
        if (!input || input.mode === 'argument') {
            return analyzeArgument(input, options);
        }
        return analyzeTriad(input, options);
    }

    function normalizeGuided(form, leftTerm, rightTerm, options) {
        const encoded = encodeCategorical(form, leftTerm, rightTerm);
        if (!encoded.ok) {
            return encoded;
        }
        const settings = options || {};
        const trace = [RULES.R1];
        if (settings.renderHistorical) {
            trace.push(RULES.R2);
        }
        trace.push(RULES.R3);
        return {
            ok: true,
            status: 'NORMALIZED',
            statement: encoded.statement,
            historical: historicalText(encoded.statement),
            normalized: normalizedText(encoded.statement),
            set: setNormalization(encoded.statement),
            ruleTrace: trace
        };
    }

    function normalizeStatement(value) {
        const validation = validateStatement(value);
        if (!validation.ok) {
            return { ok: false, status: 'INPUT_ERROR', errors: validation.errors, ruleTrace: [] };
        }
        return {
            ok: true,
            status: 'NORMALIZED',
            statement: clone(value),
            historical: historicalText(value),
            normalized: normalizedText(value),
            set: setNormalization(value),
            ruleTrace: [RULES.R2, RULES.R3]
        };
    }

    function applyRule(rule, payload) {
        const data = payload || {};
        switch (rule) {
        case RULES.R1:
            return encodeCategorical(data.form, data.leftTerm, data.rightTerm);
        case RULES.R2:
            if (!validateStatement(data.statement).ok) {
                return { ok: false, status: 'INPUT_ERROR', errors: validateStatement(data.statement).errors };
            }
            return { ok: true, output: historicalText(data.statement), ruleTrace: [RULES.R2] };
        case RULES.R3:
            if (!validateStatement(data.statement).ok) {
                return { ok: false, status: 'INPUT_ERROR', errors: validateStatement(data.statement).errors };
            }
            return { ok: true, output: setNormalization(data.statement), ruleTrace: [RULES.R3] };
        case RULES.R4:
            return contradict(data.statement);
        case RULES.R5:
            return argumentToTriad(data.input);
        case RULES.R6:
            return swapRelation(data.statement);
        case RULES.R7:
            return reorderTriad(data.statements, data.order);
        case RULES.R8:
            return matchAntilogism(data.statements);
        case RULES.R9:
            return deriveTarget(data.statements, data.targetIndex, data.match);
        case RULES.R10:
            return data.mode === 'triad'
                ? auditTriad(data.statements)
                : auditArgument(data.premises, data.conclusion);
        default:
            return {
                ok: false,
                status: 'UNAVAILABLE',
                errors: [{ path: 'rule', code: 'UNSUPPORTED_TRANSFORMATION', value: rule }]
            };
        }
    }

    const PRESETS = Object.freeze({
        'source-triad': Object.freeze({
            id: 'source-triad',
            guided: false,
            input: Object.freeze({
                mode: 'triad',
                statements: Object.freeze([
                    Object.freeze(statement('EXCL', 'S', false, 'P', false)),
                    Object.freeze(statement('EXCL', 'M', false, 'P', true)),
                    Object.freeze(statement('OVERLAP', 'S', false, 'M', false))
                ]),
                targetIndex: 2
            })
        }),
        barbara: Object.freeze({
            id: 'barbara', guided: true,
            input: Object.freeze({
                mode: 'argument',
                premises: Object.freeze([
                    Object.freeze(statement('EXCL', 'M', false, 'P', true)),
                    Object.freeze(statement('EXCL', 'S', false, 'M', true))
                ]),
                conclusion: Object.freeze(statement('EXCL', 'S', false, 'P', true))
            })
        }),
        baroco: Object.freeze({
            id: 'baroco', guided: true,
            input: Object.freeze({
                mode: 'argument',
                premises: Object.freeze([
                    Object.freeze(statement('EXCL', 'P', false, 'M', true)),
                    Object.freeze(statement('OVERLAP', 'S', false, 'M', true))
                ]),
                conclusion: Object.freeze(statement('OVERLAP', 'S', false, 'P', true))
            })
        }),
        bocardo: Object.freeze({
            id: 'bocardo', guided: true,
            input: Object.freeze({
                mode: 'argument',
                premises: Object.freeze([
                    Object.freeze(statement('OVERLAP', 'M', false, 'P', true)),
                    Object.freeze(statement('EXCL', 'M', false, 'S', true))
                ]),
                conclusion: Object.freeze(statement('OVERLAP', 'S', false, 'P', true))
            })
        }),
        'invalid-middle': Object.freeze({
            id: 'invalid-middle', guided: false,
            input: Object.freeze({
                mode: 'argument',
                premises: Object.freeze([
                    Object.freeze(statement('EXCL', 'P', false, 'M', true)),
                    Object.freeze(statement('EXCL', 'S', false, 'M', true))
                ]),
                conclusion: Object.freeze(statement('EXCL', 'S', false, 'P', true))
            })
        }),
        'existential-trap': Object.freeze({
            id: 'existential-trap', guided: false,
            input: Object.freeze({
                mode: 'argument',
                premises: Object.freeze([
                    Object.freeze(statement('EXCL', 'M', false, 'P', true)),
                    Object.freeze(statement('EXCL', 'S', false, 'M', true))
                ]),
                conclusion: Object.freeze(statement('OVERLAP', 'S', false, 'P', false))
            })
        }),
        'false-triad': Object.freeze({
            id: 'false-triad', guided: false,
            input: Object.freeze({
                mode: 'triad',
                statements: Object.freeze([
                    Object.freeze(statement('EXCL', 'S', false, 'P', false)),
                    Object.freeze(statement('EXCL', 'M', false, 'P', true)),
                    Object.freeze(statement('OVERLAP', 'S', false, 'M', true))
                ]),
                targetIndex: 2
            })
        })
    });

    function getPreset(id) {
        const preset = PRESETS[id] || PRESETS['source-triad'];
        return { id: preset.id, guided: preset.guided, input: clone(preset.input) };
    }

    class ExplorerState {
        constructor(presetId) {
            const preset = getPreset(presetId || 'source-triad');
            this.presetId = preset.id;
            this.guided = preset.guided;
            this.input = preset.input;
            this.analysis = null;
            this.currentStep = 0;
        }

        loadPreset(id) {
            const preset = getPreset(id);
            this.presetId = preset.id;
            this.guided = preset.guided;
            this.input = preset.input;
            this.analysis = null;
            this.currentStep = 0;
            return this;
        }

        setInput(input, options) {
            this.input = clone(input);
            this.guided = Boolean(options && options.guided);
            this.presetId = options && options.presetId ? options.presetId : 'custom';
            this.analysis = null;
            this.currentStep = 0;
            return this;
        }

        run() {
            this.analysis = analyze(this.input, { guided: this.guided });
            this.currentStep = 0;
            return this.analysis;
        }

        stepCount() {
            return this.analysis ? this.analysis.steps.length : 0;
        }

        next() {
            if (this.analysis) {
                this.currentStep = Math.min(this.currentStep + 1, this.analysis.steps.length - 1);
            }
            return this.currentStep;
        }

        previous() {
            this.currentStep = Math.max(0, this.currentStep - 1);
            return this.currentStep;
        }

        showAll() {
            if (this.analysis) {
                this.currentStep = this.analysis.steps.length - 1;
            }
            return this.currentStep;
        }

        serializeMathematics() {
            return JSON.stringify({
                input: this.input,
                guided: this.guided,
                presetId: this.presetId,
                analysis: this.analysis,
                currentStep: this.currentStep
            });
        }
    }

    const TEXT = Object.freeze({
        zh: Object.freeze({
            static_title: 'Ladd-Franklin 技法：排除关系与不一致三元组',
            static_purpose: '本工具处理类项之间的排除与不完全排除，并检验三个类项是否符合 Ladd-Franklin 的不一致三元组形式。交互核验需要 JavaScript；下列说明始终可读。',
            original_label: '原始文献读法',
            historical_label: '历史转写',
            modern_normalization_label: '现代集合规范化',
            semantic_label: '现代语义核验',
            reconstruction_label: '现代集合规范化 / 本站引导式重构',
            signs_title: '两个关系号',
            excl_explanation: '上划楔号表示排除：两个类没有共同成员。',
            overlap_explanation: '普通楔号表示不完全排除或重叠：两个类有共同成员。它绝不是普通布尔析取“或”。',
            triad_title: '规范不一致三元组',
            derivation_title: '一个获许可的推导',
            derivation_text: '由 E(S,P) 与 E(M,~P) 可推出 E(S,M)：其矛盾式 O(S,M) 与两前提组成经确认的不一致三元组。这不是消去或约分。',
            limitation_title: '文献与范围限制',
            limitation_text: '本实现仅使用已核实的 1883 与 1912 规则。沈有乾 1927 年论文全文及 Ladd-Franklin 1928 年说明的未访问部分不提供任何程序规则；本工具也不是完整类代数、通用证明器或系统 D。',
            explorer_title: 'Ladd-Franklin 技法工作台',
            explorer_intro: '选择例题或编辑三个关系式，再逐步查看规范化、论证转写、六项形式检验与独立的 255 模型核验。',
            preset_label: '例题',
            preset_source: '1883 规范三元组',
            preset_barbara: 'Barbara',
            preset_baroco: 'Baroco（原文 Baroko）',
            preset_bocardo: 'Bocardo（原文 Bokardo）',
            preset_invalid_middle: '无效中项操作',
            preset_existential: '存在预设陷阱',
            preset_false_triad: '貌似三元组但不成立',
            preset_custom: '自定义输入',
            mode_label: '输入模式',
            mode_argument: '两前提与结论',
            mode_triad: '三个关系式',
            helper_title: '八种文献支持形式生成器',
            helper_form: '形式',
            helper_target: '写入位置',
            helper_left: 'A 项',
            helper_right: 'B 项',
            helper_apply: '生成关系式',
            form_no: '没有 A 是 B',
            form_some: '有些 A 是 B',
            form_all: '所有 A 都是 B',
            form_some_not: '有些 A 不是 B',
            form_includes: 'A 包含所有 B',
            form_not_includes: 'A 不包含所有 B',
            form_nothing_besides: '除 A、B 外别无他物',
            form_something_besides: '除 A、B 外尚有他物',
            input_title: '结构化输入',
            statement_1: '关系式 1',
            statement_2: '关系式 2',
            statement_3: '关系式 3',
            premise_1: '前提 1',
            premise_2: '前提 2',
            conclusion: '结论',
            relation_label: '关系',
            relation_excl: '排除（上划楔号）',
            relation_overlap: '不完全排除/重叠（普通楔号，非“或”）',
            left_term: '左项',
            right_term: '右项',
            complement_left: '左项取补集',
            complement_right: '右项取补集',
            target_label: '三元组目标项',
            target_1: '关系式 1',
            target_2: '关系式 2',
            target_3: '关系式 3',
            analyze: '开始逐步核验',
            reset: '重置为 1883 规范三元组',
            preview_title: '四层规范化预览',
            role_header: '角色',
            phrase_header: '原始文献读法：文献支持语句',
            historical_header: '历史转写',
            normalized_header: '现代集合规范化：有符号规范式',
            set_header: '现代集合条件',
            steps_title: '获许可步骤',
            previous: '上一步',
            next: '下一步',
            show_all: '显示全部步骤',
            result_title: '最终诊断',
            result_pending: '逐步前进到最后一步后显示诊断。',
            input_error: '输入未通过结构检查。请修正标出的关系式。',
            error_repeated: '三元组中的每个关系式必须连接两个不同的基本项。',
            error_generic: '输入不符合 S、P、M 与两个许可关系构成的固定语法。',
            step_normalization: '规范化预览',
            step_argument_to_triad: '把论证转写为三元组',
            step_template_match: '逐项检验不一致三元组形式',
            step_target_derive: '从目标项取得获许可结论',
            step_semantic_audit: '穷举现代语义核验',
            step_diagnosis: '区分历史规则与现代核验',
            step_input_error: '输入结构检查',
            layer_normalization: '现代集合规范化；历史符号仅作声明式转写。',
            layer_argument: '历史转写：仅切换结论的关系号，保留两个项及顺序。',
            layer_match: '历史转写：六个条件都必须通过；相似外观不足以成立。',
            layer_derive: '历史转写：保留另外两项，并取得所选目标项的矛盾式；不作代数消去。',
            layer_audit: '现代语义核验：现代集合重构穷举三个项的 255 个非空成员类型模型。',
            layer_diagnosis: '现代语义核验：模型内蕴涵不能自动升级为 Ladd-Franklin 规则有效性。',
            layer_input_error: '输入错误：没有应用历史变换或现代语义核验。',
            rules_label: '规则与来源',
            condition_relation_count: '恰有两个排除与一个重叠',
            condition_three_terms: '恰有三个基本项',
            condition_distinct: '每个关系式连接不同基本项',
            condition_triangle: '三对项构成三角形',
            condition_common: '两个排除式的公共项极性相反',
            condition_other: '其余两项在排除式与重叠式中的极性相同',
            actual_exclusions: '排除式',
            actual_overlaps: '重叠式',
            actual_terms: '基本项',
            actual_pairs: '项对',
            actual_occurrences: '出现次数',
            actual_common: '排除式公共项',
            actual_none: '无',
            polarity_base: '基本项',
            polarity_complement: '补项',
            pass: '通过',
            fail: '未通过',
            models_checked: '已穷举 255 个模型。',
            countermodel: '首个规范反模型（S,P,M 成员类型）',
            joint_model: '首个共同满足模型（S,P,M 成员类型）',
            no_countermodel: '没有反模型。',
            no_joint_model: '没有共同满足模型。',
            status_LF_ANTILOGISM: '六项形式条件通过，且现代核验确认三式不能共同成立。',
            status_LF_VALID_ARGUMENT: '结论的矛盾式与两前提构成不一致三元组；该论证由限定规则获许可。',
            status_NOT_LF_ANTILOGISM: '该三元组不符合 Ladd-Franklin 的六项形式。',
            status_COUNTERMODEL_FOUND: '论证无效；现代核验给出满足前提但否定结论的模型。',
            status_OUTSIDE_LF_SCOPE: '现代集合核验中结论可推出，但不符合三项历史模板，因此不标为 Ladd-Franklin 规则有效。',
            status_INPUT_ERROR: '输入错误；没有进行历史规则推导。',
            status_INTERNAL_INVARIANT_FAILURE: '内部核验不一致；结果已安全停用。',
            status_NORMALIZED: '关系式已规范化。',
            step_announcement: '步骤 {current}，共 {total} 步。',
            final_announcement: '核验完成：{status}',
            helper_announcement: '已生成关系式 {index}；请开始核验。',
            reset_announcement: '已重置为 1883 规范三元组。'
        }),
        en: Object.freeze({
            static_title: 'Ladd-Franklin technique: exclusion relations and the inconsistent triad',
            static_purpose: 'This tool operates on exclusion and incomplete exclusion between class terms, then checks whether three terms fit Ladd-Franklin’s inconsistent-triad pattern. Interactive checking requires JavaScript; this explanation remains readable.',
            original_label: 'Original source reading',
            historical_label: 'Historical transcription',
            modern_normalization_label: 'Modern set normalization',
            semantic_label: 'Modern semantic audit',
            reconstruction_label: 'Modern set normalization / site-authored guided reconstruction',
            signs_title: 'The two relation signs',
            excl_explanation: 'The overlined wedge means exclusion: the two classes have no common member.',
            overlap_explanation: 'The plain wedge means incomplete exclusion or overlap: the two classes have a common member. It is never ordinary Boolean “or.”',
            triad_title: 'Canonical inconsistent triad',
            derivation_title: 'One licensed derivation',
            derivation_text: 'From E(S,P) and E(M,~P), derive E(S,M): its contradictory O(S,M) completes the confirmed inconsistent triad. This is not cancellation or algebraic solving.',
            limitation_title: 'Access and scope limitation',
            limitation_text: 'The implementation uses only verified 1883 and 1912 rules. No program rule comes from inaccessible portions of Shen 1927 or Ladd-Franklin 1928; this is not the full class algebra, a general prover, or System D.',
            explorer_title: 'Ladd-Franklin technique workbench',
            explorer_intro: 'Choose a worked example or edit three relations, then inspect normalization, argument conversion, the six-condition template, and an independent 255-model audit step by step.',
            preset_label: 'Example',
            preset_source: '1883 canonical triad',
            preset_barbara: 'Barbara',
            preset_baroco: 'Baroco (source: Baroko)',
            preset_bocardo: 'Bocardo (source: Bokardo)',
            preset_invalid_middle: 'Invalid middle-term move',
            preset_existential: 'Existential-import trap',
            preset_false_triad: 'Superficial but false triad',
            preset_custom: 'Custom input',
            mode_label: 'Input mode',
            mode_argument: 'Two premises and conclusion',
            mode_triad: 'Three relations',
            helper_title: 'Eight source-supported form generator',
            helper_form: 'Form',
            helper_target: 'Write to',
            helper_left: 'A term',
            helper_right: 'B term',
            helper_apply: 'Generate relation',
            form_no: 'No A is B',
            form_some: 'Some A is B',
            form_all: 'All A is B',
            form_some_not: 'Some A is not B',
            form_includes: 'A includes all B',
            form_not_includes: 'A does not include all B',
            form_nothing_besides: 'Nothing besides A and B',
            form_something_besides: 'Something besides A and B',
            input_title: 'Structured input',
            statement_1: 'Statement 1',
            statement_2: 'Statement 2',
            statement_3: 'Statement 3',
            premise_1: 'Premise 1',
            premise_2: 'Premise 2',
            conclusion: 'Conclusion',
            relation_label: 'Relation',
            relation_excl: 'Exclusion (overlined wedge)',
            relation_overlap: 'Incomplete exclusion/overlap (plain wedge, not “or”)',
            left_term: 'Left term',
            right_term: 'Right term',
            complement_left: 'Complement left term',
            complement_right: 'Complement right term',
            target_label: 'Triad target member',
            target_1: 'Statement 1',
            target_2: 'Statement 2',
            target_3: 'Statement 3',
            analyze: 'Begin step-by-step check',
            reset: 'Reset to 1883 canonical triad',
            preview_title: 'Four-layer normalization preview',
            role_header: 'Role',
            phrase_header: 'Original source reading: source-supported phrase',
            historical_header: 'Historical transcription',
            normalized_header: 'Modern set normalization: signed form',
            set_header: 'Modern set condition',
            steps_title: 'Licensed steps',
            previous: 'Previous step',
            next: 'Next step',
            show_all: 'Show all steps',
            result_title: 'Final diagnosis',
            result_pending: 'Advance to the final step to reveal the diagnosis.',
            input_error: 'The structured input did not pass validation. Correct the marked relation.',
            error_repeated: 'Each relation in triad mode must connect two distinct base terms.',
            error_generic: 'Input must use only S, P, M and the two licensed relations.',
            step_normalization: 'Normalization preview',
            step_argument_to_triad: 'Convert the argument to a triad',
            step_template_match: 'Check the inconsistent-triad template condition by condition',
            step_target_derive: 'Obtain the licensed conclusion from the target member',
            step_semantic_audit: 'Exhaustive modern semantic audit',
            step_diagnosis: 'Separate the historical rule from the modern audit',
            step_input_error: 'Structured-input check',
            layer_normalization: 'Modern set normalization; historical signs are declared transcriptions only.',
            layer_argument: 'Historical transcription: toggle only the conclusion relation; preserve both literals and their order.',
            layer_match: 'Historical transcription: all six conditions must pass; visual similarity is insufficient.',
            layer_derive: 'Historical transcription: retain the other two members and contradict the selected target; no cancellation is performed.',
            layer_audit: 'Modern semantic audit: the set reconstruction exhausts all 255 nonempty membership-type models for three terms.',
            layer_diagnosis: 'Modern semantic audit: model-theoretic entailment alone is not upgraded to validity by Ladd-Franklin’s rule.',
            layer_input_error: 'Input error: no historical transformation or modern semantic audit was applied.',
            rules_label: 'Rules and sources',
            condition_relation_count: 'Exactly two exclusions and one overlap',
            condition_three_terms: 'Exactly three base terms',
            condition_distinct: 'Each relation joins distinct base terms',
            condition_triangle: 'The three term-pairs form a triangle',
            condition_common: 'The shared term in the exclusions has opposite polarity',
            condition_other: 'Each other term keeps its polarity between exclusion and overlap',
            actual_exclusions: 'exclusions',
            actual_overlaps: 'overlaps',
            actual_terms: 'base terms',
            actual_pairs: 'term-pairs',
            actual_occurrences: 'occurrences',
            actual_common: 'shared exclusion term',
            actual_none: 'none',
            polarity_base: 'base term',
            polarity_complement: 'complemented term',
            pass: 'Pass',
            fail: 'Fail',
            models_checked: 'All 255 models checked.',
            countermodel: 'First canonical countermodel (S,P,M membership types)',
            joint_model: 'First jointly satisfying model (S,P,M membership types)',
            no_countermodel: 'No countermodel exists.',
            no_joint_model: 'No jointly satisfying model exists.',
            status_LF_ANTILOGISM: 'All six template conditions pass, and the modern audit confirms that the three statements cannot coexist.',
            status_LF_VALID_ARGUMENT: 'The contradictory of the conclusion completes an inconsistent triad with the premises; the bounded rule licenses the argument.',
            status_NOT_LF_ANTILOGISM: 'The triad does not fit Ladd-Franklin’s six-condition pattern.',
            status_COUNTERMODEL_FOUND: 'The argument is invalid; a modern model satisfies the premises and falsifies the conclusion.',
            status_OUTSIDE_LF_SCOPE: 'The modern set audit finds entailment, but the three-term historical template does not apply, so this is not labeled valid by Ladd-Franklin’s rule.',
            status_INPUT_ERROR: 'Input error; no historical-rule derivation was performed.',
            status_INTERNAL_INVARIANT_FAILURE: 'Internal checks disagree; the result has been safely disabled.',
            status_NORMALIZED: 'The relation is normalized.',
            step_announcement: 'Step {current} of {total}.',
            final_announcement: 'Check complete: {status}',
            helper_announcement: 'Statement {index} generated; begin the check when ready.',
            reset_announcement: 'Reset to the 1883 canonical triad.'
        })
    });

    function interpolate(template, values) {
        return Object.keys(values).reduce(
            (text, key) => text.replace(`{${key}}`, String(values[key])),
            template
        );
    }

    function createElement(documentRef, tag, className, text) {
        const element = documentRef.createElement(tag);
        if (className) {
            element.className = className;
        }
        if (text !== undefined) {
            element.textContent = text;
        }
        return element;
    }

    function createExplorer(toolRoot) {
        if (!toolRoot || typeof toolRoot.querySelector !== 'function') {
            throw new Error('Franklin explorer root is unavailable.');
        }
        const documentRef = toolRoot.ownerDocument;
        const explorerRoot = toolRoot.querySelector('#franklin-explorer');
        const requiredIds = [
            'franklin-preset', 'franklin-mode', 'franklin-helper-form',
            'franklin-helper-target', 'franklin-helper-left', 'franklin-helper-right',
            'franklin-helper-apply', 'franklin-target', 'franklin-target-wrap',
            'franklin-analyze', 'franklin-reset', 'franklin-preview-body',
            'franklin-step-list', 'franklin-previous', 'franklin-next',
            'franklin-show-all', 'franklin-result-code', 'franklin-result-text',
            'franklin-result-detail', 'franklin-status', 'franklin-form-error'
        ];
        const nodes = Object.fromEntries(requiredIds.map((id) => [id, toolRoot.querySelector(`#${id}`)]));
        const editors = Array.from(toolRoot.querySelectorAll('.franklin-statement-editor'));
        if (!explorerRoot || requiredIds.some((id) => !nodes[id]) || editors.length !== 3) {
            throw new Error('Franklin explorer markup is incomplete.');
        }

        const sourceCheck = analyzeTriad(getPreset('source-triad').input);
        if (sourceCheck.status !== 'LF_ANTILOGISM' || sourceCheck.audit.jointlySatisfiable) {
            throw new Error('Franklin explorer invariant check failed.');
        }

        const printSummary = createElement(documentRef, 'section', 'franklin-print-summary');
        explorerRoot.appendChild(printSummary);

        const state = new ExplorerState('source-triad');
        let language = 'zh';

        function t(key) {
            return TEXT[language][key] || key;
        }

        function roleLabel(index) {
            if (state.input.mode === 'argument') {
                return t(index === 0 ? 'premise_1' : index === 1 ? 'premise_2' : 'conclusion');
            }
            return t(`statement_${index + 1}`);
        }

        function writeEditor(editor, value, index) {
            editor.querySelector('[data-field="relation"]').value = value.relation;
            editor.querySelector('[data-field="left-term"]').value = value.left.term;
            editor.querySelector('[data-field="left-negated"]').checked = value.left.negated;
            editor.querySelector('[data-field="right-term"]').value = value.right.term;
            editor.querySelector('[data-field="right-negated"]').checked = value.right.negated;
            editor.querySelector('.franklin-editor-legend').textContent = roleLabel(index);
        }

        function readEditor(editor) {
            return statement(
                editor.querySelector('[data-field="relation"]').value,
                editor.querySelector('[data-field="left-term"]').value,
                editor.querySelector('[data-field="left-negated"]').checked,
                editor.querySelector('[data-field="right-term"]').value,
                editor.querySelector('[data-field="right-negated"]').checked
            );
        }

        function readInput() {
            const values = editors.map(readEditor);
            if (nodes['franklin-mode'].value === 'argument') {
                return { mode: 'argument', premises: values.slice(0, 2), conclusion: values[2] };
            }
            return {
                mode: 'triad',
                statements: values,
                targetIndex: Number(nodes['franklin-target'].value)
            };
        }

        function writeInput() {
            nodes['franklin-mode'].value = state.input.mode;
            const values = inputStatements(state.input);
            editors.forEach((editor, index) => writeEditor(editor, values[index], index));
            const target = state.input.mode === 'triad' ? state.input.targetIndex : 2;
            nodes['franklin-target'].value = String(target === null ? 2 : target);
            nodes['franklin-target-wrap'].hidden = state.input.mode !== 'triad';
            nodes['franklin-helper-target'].querySelectorAll('option').forEach((option, index) => {
                option.textContent = roleLabel(index);
            });
        }

        function markCustomFromControls() {
            state.setInput(readInput(), { guided: false, presetId: 'custom' });
            nodes['franklin-preset'].value = 'custom';
        }

        function renderTranslations() {
            toolRoot.querySelectorAll('[data-franklin-i18n]').forEach((element) => {
                const value = TEXT[language][element.dataset.franklinI18n];
                if (value !== undefined) {
                    element.textContent = value;
                }
            });
            const staticExclusion = toolRoot.querySelector('[data-franklin-spoken="exclusion"]');
            const staticOverlap = toolRoot.querySelector('[data-franklin-spoken="overlap"]');
            const staticTriad = toolRoot.querySelector('[data-franklin-spoken="triad"]');
            if (staticExclusion && staticOverlap && staticTriad) {
                staticExclusion.setAttribute(
                    'aria-label',
                    language === 'en' ? 'A overlined wedge B, exclusion relation' : 'A 上划楔号 B，排除关系'
                );
                staticOverlap.setAttribute(
                    'aria-label',
                    language === 'en'
                        ? 'A plain wedge B, incomplete exclusion or overlap relation'
                        : 'A 普通楔号 B，不完全排除或重叠关系'
                );
                staticTriad.setAttribute(
                    'aria-label',
                    language === 'en'
                        ? 'S overlined wedge P; M overlined wedge complement P; S plain wedge M'
                        : 'S 上划楔号 P；M 上划楔号 P 的补集；S 普通楔号 M'
                );
            }
        }

        function renderPreview() {
            const body = nodes['franklin-preview-body'];
            body.replaceChildren();
            inputStatements(state.input).forEach((item, index) => {
                const row = documentRef.createElement('tr');
                row.appendChild(createElement(documentRef, 'th', '', roleLabel(index)));
                row.lastChild.scope = 'row';
                row.appendChild(createElement(documentRef, 'td', '', sourcePhrase(item, language)));
                const historicalCell = createElement(documentRef, 'td', 'franklin-historical-glyph', historicalText(item));
                historicalCell.setAttribute('aria-label', historicalAccessibleText(item, language));
                row.appendChild(historicalCell);
                row.appendChild(createElement(documentRef, 'td', 'franklin-code', normalizedText(item)));
                row.appendChild(createElement(documentRef, 'td', 'franklin-set-condition', setNormalization(item)));
                body.appendChild(row);
            });
        }

        function conditionLabel(id) {
            const keys = {
                RELATION_COUNT: 'condition_relation_count',
                THREE_BASE_TERMS: 'condition_three_terms',
                DISTINCT_TERMS_PER_STATEMENT: 'condition_distinct',
                TRIANGLE: 'condition_triangle',
                COMMON_EXCLUSION_OPPOSITE: 'condition_common',
                OTHER_TERMS_SAME_POLARITY: 'condition_other'
            };
            return t(keys[id]);
        }

        function polarityText(negated) {
            if (negated === null || negated === undefined) {
                return t('actual_none');
            }
            return t(negated ? 'polarity_complement' : 'polarity_base');
        }

        function conditionActualText(condition) {
            const actual = condition.actual;
            switch (condition.id) {
            case 'RELATION_COUNT':
                return `${t('actual_exclusions')}: ${actual.exclusions}; ${t('actual_overlaps')}: ${actual.overlaps}`;
            case 'THREE_BASE_TERMS':
                return `${t('actual_terms')}: ${actual.length ? actual.join(', ') : t('actual_none')}`;
            case 'DISTINCT_TERMS_PER_STATEMENT':
                return `${t('actual_pairs')}: ${actual.join(', ')}`;
            case 'TRIANGLE':
                return `${t('actual_pairs')}: ${actual.pairs.join(', ')}; ${t('actual_occurrences')}: ${Object.entries(actual.occurrenceCounts).map(([term, count]) => `${term}=${count}`).join(', ')}`;
            case 'COMMON_EXCLUSION_OPPOSITE':
                return `${t('actual_common')}: ${actual.term || t('actual_none')} (${actual.polarities.map(polarityText).join(' / ') || t('actual_none')})`;
            case 'OTHER_TERMS_SAME_POLARITY':
                return actual.length
                    ? actual.map((item) => `${item.term}: EXCL=${polarityText(item.exclusionNegated)}, OVERLAP=${polarityText(item.overlapNegated)}`).join('; ')
                    : t('actual_none');
            default:
                return '';
            }
        }

        function stepTitle(id) {
            return t(`step_${id.replace(/-/g, '_')}`);
        }

        function layerText(id) {
            const keys = {
                normalization: 'layer_normalization',
                'argument-to-triad': 'layer_argument',
                'template-match': 'layer_match',
                'target-derive': 'layer_derive',
                'semantic-audit': 'layer_audit',
                diagnosis: 'layer_diagnosis',
                'input-error': 'layer_input_error'
            };
            return t(keys[id]);
        }

        function sourceLine(step) {
            const rules = step.rules.join(', ');
            const sources = step.sources.map((id) => `${id}: ${SOURCE_DETAILS[id]}`).join('; ');
            return [rules, sources].filter(Boolean).join(' — ');
        }

        function renderAuditDetail(container, audit, mode) {
            const summary = createElement(documentRef, 'p', 'franklin-audit-summary', t('models_checked'));
            container.appendChild(summary);
            if (mode === 'argument') {
                const message = audit.countermodel
                    ? `${t('countermodel')}: CM{${audit.countermodel.join(', ')}}`
                    : t('no_countermodel');
                container.appendChild(createElement(documentRef, 'p', 'franklin-model-output', message));
            } else {
                const message = audit.model
                    ? `${t('joint_model')}: CM{${audit.model.join(', ')}}`
                    : t('no_joint_model');
                container.appendChild(createElement(documentRef, 'p', 'franklin-model-output', message));
            }
        }

        function renderSteps() {
            const list = nodes['franklin-step-list'];
            list.replaceChildren();
            if (!state.analysis) {
                return;
            }
            state.analysis.steps.forEach((step, index) => {
                const item = createElement(documentRef, 'li', 'franklin-step');
                item.dataset.stepId = step.id;
                item.dataset.screenState = index <= state.currentStep ? 'reached' : 'unreached';
                item.hidden = index > state.currentStep;
                if (item.hidden) {
                    item.setAttribute('aria-hidden', 'true');
                }
                item.appendChild(createElement(
                    documentRef,
                    'h4',
                    'franklin-step-title',
                    `${index + 1}. ${stepTitle(step.id)}`
                ));
                item.appendChild(createElement(documentRef, 'p', '', layerText(step.id)));
                const source = sourceLine(step);
                if (source) {
                    const sourceNode = createElement(documentRef, 'p', 'franklin-source-line', `${t('rules_label')}: ${source}`);
                    sourceNode.dataset.sourceIds = step.sources.join(' ');
                    item.appendChild(sourceNode);
                }
                if (step.id === 'template-match') {
                    const conditions = createElement(documentRef, 'ol', 'franklin-condition-list');
                    step.conditions.forEach((condition) => {
                        const text = `${condition.passed ? t('pass') : t('fail')}: ${conditionLabel(condition.id)} — ${conditionActualText(condition)}`;
                        const conditionItem = createElement(documentRef, 'li', '', text);
                        conditionItem.dataset.condition = condition.id;
                        conditionItem.dataset.passed = String(condition.passed);
                        conditions.appendChild(conditionItem);
                    });
                    item.appendChild(conditions);
                }
                if (step.id === 'argument-to-triad') {
                    const transcription = state.analysis.triad.map(historicalText).join('; ');
                    const output = createElement(
                        documentRef,
                        'p',
                        'franklin-historical-glyph',
                        `${t('historical_label')}: ${transcription}`
                    );
                    output.setAttribute(
                        'aria-label',
                        state.analysis.triad.map((value) => historicalAccessibleText(value, language)).join('; ')
                    );
                    item.appendChild(output);
                }
                if (step.id === 'target-derive' && state.analysis.derivation) {
                    const retained = state.analysis.derivation.retained.map(normalizedText).join(', ');
                    item.appendChild(createElement(
                        documentRef,
                        'p',
                        'franklin-code',
                        `${t('modern_normalization_label')}: ${retained} ⇒ ${normalizedText(state.analysis.derivation.conclusion)}`
                    ));
                }
                if (step.id === 'semantic-audit') {
                    renderAuditDetail(item, step.audit, state.input.mode);
                }
                list.appendChild(item);
            });
        }

        function inputErrorText() {
            const errors = state.analysis && state.analysis.status === 'INPUT_ERROR'
                ? state.analysis.errors
                : [];
            return errors.some((item) => item.code === 'REPEATED_BASE_TERM')
                ? t('error_repeated')
                : t('error_generic');
        }

        function resultDetailText() {
            if (!state.analysis) {
                return '';
            }
            if (state.analysis.status === 'COUNTERMODEL_FOUND') {
                return `${t('semantic_label')}: ${t('countermodel')}: CM{${state.analysis.audit.countermodel.join(', ')}}`;
            }
            if (state.analysis.status === 'NOT_LF_ANTILOGISM' && state.analysis.audit.model) {
                return `${t('semantic_label')}: ${t('joint_model')}: CM{${state.analysis.audit.model.join(', ')}}`;
            }
            if (state.analysis.derivation && state.analysis.derivation.ok) {
                const retained = state.analysis.derivation.retained.map(normalizedText).join(', ');
                return `${t('modern_normalization_label')}: ${retained} ⇒ ${normalizedText(state.analysis.derivation.conclusion)} (${RULES.R9}; A-P1, A-P2)`;
            }
            return '';
        }

        function appendPrintDefinition(list, term, description) {
            list.appendChild(createElement(documentRef, 'dt', '', term));
            list.appendChild(createElement(documentRef, 'dd', '', description));
        }

        function renderPrintSummary() {
            printSummary.replaceChildren();
            if (!state.analysis) {
                return;
            }
            printSummary.appendChild(createElement(documentRef, 'h3', '', t('result_title')));
            const definitions = createElement(documentRef, 'dl', 'franklin-print-definition-list');
            const statements = inputStatements(state.input);
            appendPrintDefinition(
                definitions,
                t('input_title'),
                statements.map((item, index) => `${roleLabel(index)}: ${sourcePhrase(item, language)}`).join('; ')
            );
            appendPrintDefinition(
                definitions,
                t('historical_label'),
                statements.map(historicalText).join('; ')
            );
            appendPrintDefinition(
                definitions,
                t('modern_normalization_label'),
                statements.map((item) => `${normalizedText(item)} (${setNormalization(item)})`).join('; ')
            );
            appendPrintDefinition(
                definitions,
                t('semantic_label'),
                state.analysis.status === 'INPUT_ERROR' ? t('layer_input_error') : t('layer_diagnosis')
            );
            printSummary.appendChild(definitions);

            const code = createElement(documentRef, 'strong', 'franklin-print-result-code', state.analysis.status);
            const codeLine = createElement(documentRef, 'p');
            codeLine.appendChild(code);
            printSummary.appendChild(codeLine);
            printSummary.appendChild(createElement(
                documentRef,
                'p',
                'franklin-print-result-text',
                t(`status_${state.analysis.status}`)
            ));
            const detail = resultDetailText();
            if (detail) {
                printSummary.appendChild(createElement(documentRef, 'p', 'franklin-result-detail', detail));
            } else if (state.analysis.status === 'INPUT_ERROR') {
                const codes = state.analysis.errors.map((item) => (
                    item.path ? `${item.code} (${item.path})` : item.code
                )).join('; ');
                printSummary.appendChild(createElement(
                    documentRef,
                    'p',
                    'franklin-result-detail',
                    `${inputErrorText()} ${codes}`
                ));
            }
        }

        function renderErrors() {
            const error = nodes['franklin-form-error'];
            const analysisErrors = state.analysis && state.analysis.status === 'INPUT_ERROR'
                ? state.analysis.errors
                : [];
            error.hidden = analysisErrors.length === 0;
            error.textContent = inputErrorText();
            editors.forEach((editor, index) => {
                const invalid = analysisErrors.some((item) => item.path.startsWith(`statements[${index}]`));
                editor.querySelectorAll('select, input').forEach((control) => {
                    if (invalid) {
                        control.setAttribute('aria-invalid', 'true');
                    } else {
                        control.removeAttribute('aria-invalid');
                    }
                });
            });
        }

        function renderResult() {
            const code = nodes['franklin-result-code'];
            const text = nodes['franklin-result-text'];
            const detail = nodes['franklin-result-detail'];
            detail.textContent = '';
            if (!state.analysis || state.currentStep < state.analysis.steps.length - 1) {
                code.textContent = '—';
                text.textContent = t('result_pending');
                return;
            }
            code.textContent = state.analysis.status;
            text.textContent = t(`status_${state.analysis.status}`);
            detail.textContent = resultDetailText();
        }

        function renderNavigation() {
            const count = state.stepCount();
            nodes['franklin-previous'].disabled = !count || state.currentStep === 0;
            nodes['franklin-next'].disabled = !count || state.currentStep >= count - 1;
            nodes['franklin-show-all'].disabled = !count || state.currentStep >= count - 1;
        }

        function render() {
            writeInput();
            renderPreview();
            renderSteps();
            renderErrors();
            renderResult();
            renderPrintSummary();
            renderNavigation();
        }

        function announceStep() {
            const count = state.stepCount();
            nodes['franklin-status'].textContent = state.currentStep === count - 1
                ? interpolate(t('final_announcement'), { status: state.analysis.status })
                : interpolate(t('step_announcement'), { current: state.currentStep + 1, total: count });
        }

        nodes['franklin-preset'].addEventListener('change', () => {
            if (nodes['franklin-preset'].value === 'custom') {
                state.setInput(readInput(), { guided: false, presetId: 'custom' });
                render();
                nodes['franklin-status'].textContent = t('preset_custom');
                return;
            }
            state.loadPreset(nodes['franklin-preset'].value);
            state.run();
            render();
            announceStep();
        });

        nodes['franklin-mode'].addEventListener('change', () => {
            markCustomFromControls();
            render();
        });

        editors.forEach((editor) => {
            editor.addEventListener('change', () => {
                markCustomFromControls();
                render();
            });
        });

        nodes['franklin-target'].addEventListener('change', () => {
            markCustomFromControls();
            state.run();
            render();
            announceStep();
        });

        nodes['franklin-helper-apply'].addEventListener('click', () => {
            const generated = encodeCategorical(
                nodes['franklin-helper-form'].value,
                nodes['franklin-helper-left'].value,
                nodes['franklin-helper-right'].value
            );
            if (!generated.ok) {
                return;
            }
            const target = Number(nodes['franklin-helper-target'].value);
            writeEditor(editors[target], generated.statement, target);
            markCustomFromControls();
            render();
            nodes['franklin-status'].textContent = interpolate(t('helper_announcement'), { index: target + 1 });
        });

        nodes['franklin-analyze'].addEventListener('click', () => {
            state.setInput(readInput(), {
                guided: state.guided,
                presetId: state.presetId
            });
            state.run();
            render();
            announceStep();
        });

        nodes['franklin-reset'].addEventListener('click', () => {
            state.loadPreset('source-triad');
            nodes['franklin-preset'].value = 'source-triad';
            state.run();
            render();
            nodes['franklin-status'].textContent = t('reset_announcement');
            nodes['franklin-preset'].focus();
        });

        nodes['franklin-previous'].addEventListener('click', () => {
            state.previous();
            render();
            announceStep();
        });
        nodes['franklin-next'].addEventListener('click', () => {
            state.next();
            render();
            announceStep();
        });
        nodes['franklin-show-all'].addEventListener('click', () => {
            state.showAll();
            render();
            announceStep();
        });

        state.run();
        renderTranslations();
        render();

        return Object.freeze({
            root: explorerRoot,
            state,
            setLanguage(nextLanguage) {
                language = nextLanguage === 'en' ? 'en' : 'zh';
                renderTranslations();
                render();
            },
            getLanguage: () => language,
            serializeMathematics: () => state.serializeMathematics()
        });
    }

    return Object.freeze({
        TERMS,
        RELATIONS,
        TYPE_ORDER,
        RULES,
        FORM_MAP,
        SOURCE_DETAILS,
        TEXT,
        PRESETS,
        literal,
        statement,
        validateStatement,
        validateInput,
        encodeCategorical,
        normalizedText,
        historicalText,
        historicalAccessibleText,
        setNormalization,
        sourcePhrase,
        normalizationViews,
        normalizeGuided,
        normalizeStatement,
        contradict,
        swapRelation,
        argumentToTriad,
        reorderTriad,
        matchAntilogism,
        statementTruth,
        enumerateModels,
        auditArgument,
        auditTriad,
        deriveTarget,
        analyzeArgument,
        analyzeTriad,
        analyze,
        applyRule,
        getPreset,
        ExplorerState,
        createExplorer
    });
}));
