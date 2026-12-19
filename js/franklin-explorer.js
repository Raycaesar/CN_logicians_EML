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
        'A-P3': 'Eugene Shen (1927), pp. 54–60',
        'A-P4': 'Christine Ladd-Franklin (1928), pp. 532–534',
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

    return Object.freeze({
        TERMS,
        RELATIONS,
        TYPE_ORDER,
        RULES,
        FORM_MAP,
        SOURCE_DETAILS,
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
        ExplorerState
    });
}));
