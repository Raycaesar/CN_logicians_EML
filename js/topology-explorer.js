(function topologyExplorerModule(globalScope) {
  'use strict';

  const STATUS = Object.freeze({
    INPUT_ERROR: 'INPUT_ERROR',
    TOPOLOGY_VALID: 'TOPOLOGY_VALID',
    TOPOLOGY_INVALID: 'TOPOLOGY_INVALID',
    FORMULA_ERROR: 'FORMULA_ERROR',
    INTERNAL_INVARIANT_FAILURE: 'INTERNAL_INVARIANT_FAILURE',
    TRUE_AT_SELECTED_POINT: 'TRUE_AT_SELECTED_POINT',
    FALSE_AT_SELECTED_POINT: 'FALSE_AT_SELECTED_POINT',
    TRUE_THROUGHOUT_CURRENT_MODEL: 'TRUE_THROUGHOUT_CURRENT_MODEL',
    NOT_TRUE_THROUGHOUT_CURRENT_MODEL: 'NOT_TRUE_THROUGHOUT_CURRENT_MODEL',
    ALL_VALUATIONS_TRUE_IN_CURRENT_TOPOLOGY: 'ALL_VALUATIONS_TRUE_IN_CURRENT_TOPOLOGY',
    COUNTERVALUATION_IN_CURRENT_TOPOLOGY: 'COUNTERVALUATION_IN_CURRENT_TOPOLOGY'
  });

  const POINT_IDS = Object.freeze(['a', 'b', 'c', 'd', 'e']);
  const ATOMS = Object.freeze(['p', 'q', 'r']);
  const MAX_FORMULA_TOKENS = 128;
  const MAX_FORMULA_DEPTH = 32;

  function copyModel(model) {
    const source = model || {};
    return {
      id: source.id || 'CUSTOM',
      points: Array.isArray(source.points) ? source.points.slice() : source.points,
      topology: Array.isArray(source.topology)
        ? source.topology.map((subset) => (Array.isArray(subset) ? subset.slice() : subset))
        : source.topology,
      valuation: source.valuation && typeof source.valuation === 'object'
        ? Object.fromEntries(ATOMS.map((atom) => [
          atom,
          Array.isArray(source.valuation[atom])
            ? source.valuation[atom].slice()
            : source.valuation[atom]
        ]))
        : source.valuation,
      selectedPoint: source.selectedPoint == null ? null : source.selectedPoint
    };
  }

  const PRESETS = Object.freeze({
    'DISCRETE-2': Object.freeze({
      id: 'DISCRETE-2',
      points: Object.freeze(['a', 'b']),
      topology: Object.freeze([Object.freeze([]), Object.freeze(['a']), Object.freeze(['b']), Object.freeze(['a', 'b'])]),
      valuation: Object.freeze({ p: Object.freeze(['a']), q: Object.freeze(['b']), r: Object.freeze([]) }),
      selectedPoint: 'a',
      formula: '□p'
    }),
    'INDISCRETE-2': Object.freeze({
      id: 'INDISCRETE-2',
      points: Object.freeze(['a', 'b']),
      topology: Object.freeze([Object.freeze([]), Object.freeze(['a', 'b'])]),
      valuation: Object.freeze({ p: Object.freeze(['a']), q: Object.freeze(['b']), r: Object.freeze([]) }),
      selectedPoint: 'a',
      formula: '◇p'
    }),
    'SIERPINSKI-2': Object.freeze({
      id: 'SIERPINSKI-2',
      points: Object.freeze(['a', 'b']),
      topology: Object.freeze([Object.freeze([]), Object.freeze(['b']), Object.freeze(['a', 'b'])]),
      valuation: Object.freeze({ p: Object.freeze(['b']), q: Object.freeze(['a']), r: Object.freeze([]) }),
      selectedPoint: 'b',
      formula: '□◇p'
    }),
    'NONTRIVIAL-3': Object.freeze({
      id: 'NONTRIVIAL-3',
      points: Object.freeze(['a', 'b', 'c']),
      topology: Object.freeze([
        Object.freeze([]),
        Object.freeze(['a']),
        Object.freeze(['b']),
        Object.freeze(['a', 'b']),
        Object.freeze(['a', 'b', 'c'])
      ]),
      valuation: Object.freeze({ p: Object.freeze(['a', 'c']), q: Object.freeze(['b']), r: Object.freeze([]) }),
      selectedPoint: 'c',
      formula: '□p'
    })
  });

  function getPreset(id) {
    if (!Object.prototype.hasOwnProperty.call(PRESETS, id)) {
      return null;
    }
    const model = copyModel(PRESETS[id]);
    model.formula = PRESETS[id].formula;
    return model;
  }

  function errorResult(status, code, details) {
    return {
      ok: false,
      status,
      error: Object.assign({ code }, details || {})
    };
  }

  function maskForSubset(points, subset) {
    let mask = 0;
    subset.forEach((point) => {
      mask |= (1 << points.indexOf(point));
    });
    return mask;
  }

  function subsetForMask(points, mask) {
    return points.filter((point, index) => (mask & (1 << index)) !== 0);
  }

  function canonicalSubset(points, subset) {
    const members = new Set(subset);
    return points.filter((point) => members.has(point));
  }

  function subsetKey(points, subset) {
    return String(maskForSubset(points, subset));
  }

  function powerSet(points) {
    return Array.from({ length: 1 << points.length }, (_unused, mask) => subsetForMask(points, mask));
  }

  function sameSubset(points, left, right) {
    return maskForSubset(points, left) === maskForSubset(points, right);
  }

  function isSubset(points, left, right) {
    const leftMask = maskForSubset(points, left);
    const rightMask = maskForSubset(points, right);
    return (leftMask & rightMask) === leftMask;
  }

  function union(points, left, right) {
    return subsetForMask(points, maskForSubset(points, left) | maskForSubset(points, right));
  }

  function intersection(points, left, right) {
    return subsetForMask(points, maskForSubset(points, left) & maskForSubset(points, right));
  }

  function complementOf(points, subset) {
    const fullMask = (1 << points.length) - 1;
    return subsetForMask(points, fullMask ^ maskForSubset(points, subset));
  }

  function inspectPoints(rawPoints) {
    if (!Array.isArray(rawPoints)) {
      return errorResult(STATUS.INPUT_ERROR, 'POINT_SET_NOT_ARRAY');
    }
    if (rawPoints.length === 0) {
      return errorResult(STATUS.INPUT_ERROR, 'EMPTY_POINT_SET');
    }
    if (rawPoints.length > POINT_IDS.length) {
      return errorResult(STATUS.INPUT_ERROR, 'POINT_SET_TOO_LARGE', { maximum: POINT_IDS.length });
    }
    const seen = new Set();
    for (const point of rawPoints) {
      if (typeof point !== 'string' || !POINT_IDS.includes(point)) {
        return errorResult(STATUS.INPUT_ERROR, `UNSAFE_POINT_IDENTIFIER:${String(point)}`, { point });
      }
      if (seen.has(point)) {
        return errorResult(STATUS.INPUT_ERROR, `DUPLICATE_POINT_IDENTIFIER:${point}`, { point });
      }
      seen.add(point);
    }
    const points = rawPoints.slice();
    return { ok: true, points };
  }

  function inspectSubset(points, rawSubset, field) {
    if (!Array.isArray(rawSubset)) {
      return errorResult(STATUS.INPUT_ERROR, 'SUBSET_NOT_ARRAY', { field });
    }
    const seen = new Set();
    for (const point of rawSubset) {
      if (!points.includes(point)) {
        const code = field.startsWith('valuation.')
          ? `VALUATION_POINT_OUTSIDE_X:${String(point)}`
          : `SUBSET_POINT_OUTSIDE_X:${String(point)}`;
        return errorResult(STATUS.INPUT_ERROR, code, { field, point });
      }
      if (seen.has(point)) {
        return errorResult(STATUS.INPUT_ERROR, `DUPLICATE_SUBSET_MEMBER:${point}`, { field, point });
      }
      seen.add(point);
    }
    return { ok: true, subset: canonicalSubset(points, rawSubset) };
  }

  function inspectModel(model) {
    if (!model || typeof model !== 'object') {
      return errorResult(STATUS.INPUT_ERROR, 'MODEL_NOT_OBJECT');
    }
    const pointInspection = inspectPoints(model.points);
    if (!pointInspection.ok) {
      return pointInspection;
    }
    const points = pointInspection.points;

    if (!Array.isArray(model.topology)) {
      return errorResult(STATUS.INPUT_ERROR, 'TOPOLOGY_NOT_ARRAY');
    }
    const topology = [];
    const openKeys = new Set();
    for (let index = 0; index < model.topology.length; index += 1) {
      const inspected = inspectSubset(points, model.topology[index], `topology.${index}`);
      if (!inspected.ok) {
        return inspected;
      }
      const key = subsetKey(points, inspected.subset);
      if (openKeys.has(key)) {
        return errorResult(STATUS.INPUT_ERROR, 'DUPLICATE_OPEN_SET', {
          field: `topology.${index}`,
          subset: inspected.subset
        });
      }
      openKeys.add(key);
      topology.push(inspected.subset);
    }
    topology.sort((left, right) => maskForSubset(points, left) - maskForSubset(points, right));

    if (!model.valuation || typeof model.valuation !== 'object' || Array.isArray(model.valuation)) {
      return errorResult(STATUS.INPUT_ERROR, 'VALUATION_NOT_OBJECT');
    }
    const valuation = {};
    for (const atom of ATOMS) {
      if (!Object.prototype.hasOwnProperty.call(model.valuation, atom)) {
        return errorResult(STATUS.INPUT_ERROR, `MISSING_VALUATION:${atom}`, { atom });
      }
      const inspected = inspectSubset(points, model.valuation[atom], `valuation.${atom}`);
      if (!inspected.ok) {
        return inspected;
      }
      valuation[atom] = inspected.subset;
    }

    const selectedPoint = model.selectedPoint == null || model.selectedPoint === ''
      ? null
      : model.selectedPoint;
    if (selectedPoint !== null && !points.includes(selectedPoint)) {
      return errorResult(STATUS.INPUT_ERROR, `SELECTED_POINT_OUTSIDE_X:${String(selectedPoint)}`, {
        point: selectedPoint
      });
    }

    return {
      ok: true,
      model: {
        id: model.id || 'CUSTOM',
        points,
        topology,
        valuation,
        selectedPoint
      }
    };
  }

  function validateTopology(model) {
    const inspected = inspectModel(model);
    if (!inspected.ok) {
      return inspected;
    }
    const prepared = inspected.model;
    const points = prepared.points;
    const topology = prepared.topology;
    const keys = new Set(topology.map((subset) => subsetKey(points, subset)));
    const empty = [];
    const whole = points.slice();

    if (!keys.has(subsetKey(points, empty))) {
      return errorResult(STATUS.TOPOLOGY_INVALID, 'MISSING_EMPTY_SET', {
        model: prepared,
        required: empty
      });
    }
    if (!keys.has(subsetKey(points, whole))) {
      return errorResult(STATUS.TOPOLOGY_INVALID, 'MISSING_WHOLE_SET', {
        model: prepared,
        required: whole
      });
    }

    for (let leftIndex = 0; leftIndex < topology.length; leftIndex += 1) {
      for (let rightIndex = leftIndex; rightIndex < topology.length; rightIndex += 1) {
        const left = topology[leftIndex];
        const right = topology[rightIndex];
        const result = union(points, left, right);
        if (!keys.has(subsetKey(points, result))) {
          return errorResult(STATUS.TOPOLOGY_INVALID, 'NOT_CLOSED_UNDER_UNIONS', {
            model: prepared,
            witness: { left, right, result }
          });
        }
      }
    }

    for (let leftIndex = 0; leftIndex < topology.length; leftIndex += 1) {
      for (let rightIndex = leftIndex; rightIndex < topology.length; rightIndex += 1) {
        const left = topology[leftIndex];
        const right = topology[rightIndex];
        const result = intersection(points, left, right);
        if (!keys.has(subsetKey(points, result))) {
          return errorResult(STATUS.TOPOLOGY_INVALID, 'NOT_CLOSED_UNDER_INTERSECTIONS', {
            model: prepared,
            witness: { left, right, result }
          });
        }
      }
    }

    return {
      ok: true,
      status: STATUS.TOPOLOGY_VALID,
      model: prepared
    };
  }

  function interiorPrepared(model, subset) {
    let resultMask = 0;
    const targetMask = maskForSubset(model.points, subset);
    model.topology.forEach((openSet) => {
      const openMask = maskForSubset(model.points, openSet);
      if ((openMask & targetMask) === openMask) {
        resultMask |= openMask;
      }
    });
    return subsetForMask(model.points, resultMask);
  }

  function closurePrepared(model, subset) {
    return complementOf(
      model.points,
      interiorPrepared(model, complementOf(model.points, subset))
    );
  }

  function closureByClosedSupersetsPrepared(model, subset) {
    const points = model.points;
    const targetMask = maskForSubset(points, subset);
    const fullMask = (1 << points.length) - 1;
    const closedSets = model.topology.map((openSet) => (
      complementOf(points, openSet)
    ));
    let resultMask = fullMask;
    closedSets.forEach((closedSet) => {
      const closedMask = maskForSubset(points, closedSet);
      if ((targetMask & closedMask) === targetMask) {
        resultMask &= closedMask;
      }
    });
    return subsetForMask(points, resultMask);
  }

  function auditTopologyInvariantsPrepared(model) {
    const points = model.points;
    const failures = [];
    const subsets = powerSet(points);
    const record = (code, details) => {
      if (failures.length === 0) {
        failures.push(Object.assign({ code }, details || {}));
      }
    };

    model.topology.forEach((openSet) => {
      if (!isSubset(points, openSet, points)) record('OPEN_SET_OUTSIDE_X', { openSet });
    });
    ATOMS.forEach((atom) => {
      if (!isSubset(points, model.valuation[atom], points)) {
        record('VALUATION_OUTSIDE_X', { atom, subset: model.valuation[atom] });
      }
    });

    subsets.forEach((left) => {
      const intLeft = interiorPrepared(model, left);
      const clLeft = closurePrepared(model, left);
      if (!isSubset(points, intLeft, left)) record('INTERIOR_NOT_SUBSET', { subset: left });
      if (!isSubset(points, left, clLeft)) record('SUBSET_NOT_IN_CLOSURE', { subset: left });
      if (!sameSubset(points, interiorPrepared(model, intLeft), intLeft)) {
        record('INTERIOR_NOT_IDEMPOTENT', { subset: left });
      }
      if (!sameSubset(points, closurePrepared(model, clLeft), clLeft)) {
        record('CLOSURE_NOT_IDEMPOTENT', { subset: left });
      }
      const closureDual = complementOf(
        points,
        interiorPrepared(model, complementOf(points, left))
      );
      if (!sameSubset(points, clLeft, closureDual)) {
        record('CLOSURE_DUALITY_FAILURE', { subset: left });
      }
      if (!sameSubset(points, clLeft, closureByClosedSupersetsPrepared(model, left))) {
        record('CLOSURE_DEFINITION_DISAGREEMENT', { subset: left });
      }
      subsets.forEach((right) => {
        const intIntersection = interiorPrepared(model, intersection(points, left, right));
        const intersectionInt = intersection(
          points,
          interiorPrepared(model, left),
          interiorPrepared(model, right)
        );
        if (!sameSubset(points, intIntersection, intersectionInt)) {
          record('INTERIOR_INTERSECTION_FAILURE', { left, right });
        }
        const clUnion = closurePrepared(model, union(points, left, right));
        const unionCl = union(
          points,
          closurePrepared(model, left),
          closurePrepared(model, right)
        );
        if (!sameSubset(points, clUnion, unionCl)) {
          record('CLOSURE_UNION_FAILURE', { left, right });
        }
      });
    });
    return { ok: failures.length === 0, failures };
  }

  function auditTopologyInvariants(model) {
    const validation = validateTopology(model);
    if (!validation.ok) {
      return validation;
    }
    const audit = auditTopologyInvariantsPrepared(validation.model);
    return audit.ok
      ? { ok: true, status: STATUS.TOPOLOGY_VALID, failures: [], model: validation.model }
      : errorResult(STATUS.INTERNAL_INVARIANT_FAILURE, audit.failures[0].code, {
        failure: audit.failures[0]
      });
  }

  function checkedSetOperation(model, subset, operation) {
    const validation = validateTopology(model);
    if (!validation.ok) {
      return validation;
    }
    const inspectedSubset = inspectSubset(validation.model.points, subset, 'operand');
    if (!inspectedSubset.ok) {
      return inspectedSubset;
    }
    return {
      ok: true,
      status: STATUS.TOPOLOGY_VALID,
      result: operation(validation.model, inspectedSubset.subset)
    };
  }

  function interior(model, subset) {
    return checkedSetOperation(model, subset, interiorPrepared);
  }

  function closure(model, subset) {
    return checkedSetOperation(model, subset, closurePrepared);
  }

  function tokenize(input) {
    if (typeof input !== 'string') {
      return errorResult(STATUS.FORMULA_ERROR, 'FORMULA_NOT_STRING', { offset: 0 });
    }
    const tokens = [];
    let offset = 0;
    while (offset < input.length) {
      const character = input[offset];
      if (/\s/u.test(character)) {
        offset += 1;
        continue;
      }
      const pair = input.slice(offset, offset + 2);
      if (pair === '->') {
        tokens.push({ type: 'IMPLIES', value: '→', offset });
        offset += 2;
      } else if (pair === '[]') {
        tokens.push({ type: 'BOX', value: '□', offset });
        offset += 2;
      } else if (pair === '<>') {
        tokens.push({ type: 'DIAMOND', value: '◇', offset });
        offset += 2;
      } else {
        const simple = {
          p: 'ATOM', q: 'ATOM', r: 'ATOM',
          '¬': 'NOT', '!': 'NOT',
          '∧': 'AND', '&': 'AND',
          '∨': 'OR', '|': 'OR',
          '→': 'IMPLIES',
          '□': 'BOX',
          '◇': 'DIAMOND',
          '(': 'LPAREN',
          ')': 'RPAREN'
        };
        if (!Object.prototype.hasOwnProperty.call(simple, character)) {
          return errorResult(STATUS.FORMULA_ERROR, 'UNKNOWN_TOKEN', { offset, token: character });
        }
        const type = simple[character];
        tokens.push({
          type,
          value: type === 'ATOM' ? character : {
            NOT: '¬', AND: '∧', OR: '∨', IMPLIES: '→', BOX: '□', DIAMOND: '◇'
          }[type] || character,
          offset
        });
        offset += 1;
      }
      if (tokens.length > MAX_FORMULA_TOKENS) {
        return errorResult(STATUS.FORMULA_ERROR, 'TOKEN_LIMIT_EXCEEDED', {
          offset,
          maximum: MAX_FORMULA_TOKENS
        });
      }
    }
    tokens.push({ type: 'EOF', value: '', offset: input.length });
    return { ok: true, tokens };
  }

  function nodeDepth(node) {
    if (node.type === 'ATOM') {
      return 1;
    }
    if (node.child) {
      return 1 + nodeDepth(node.child);
    }
    return 1 + Math.max(nodeDepth(node.left), nodeDepth(node.right));
  }

  function normalizedFormula(node) {
    switch (node.type) {
      case 'ATOM': return node.name;
      case 'NOT': return `¬${normalizedFormula(node.child)}`;
      case 'BOX': return `□${normalizedFormula(node.child)}`;
      case 'DIAMOND': return `◇${normalizedFormula(node.child)}`;
      case 'AND': return `(${normalizedFormula(node.left)}∧${normalizedFormula(node.right)})`;
      case 'OR': return `(${normalizedFormula(node.left)}∨${normalizedFormula(node.right)})`;
      case 'IMPLIES': return `(${normalizedFormula(node.left)}→${normalizedFormula(node.right)})`;
      default: throw new Error(`Unknown AST node: ${String(node.type)}`);
    }
  }

  function astText(node) {
    switch (node.type) {
      case 'ATOM': return node.name;
      case 'NOT': return `NOT(${astText(node.child)})`;
      case 'BOX': return `BOX(${astText(node.child)})`;
      case 'DIAMOND': return `DIAMOND(${astText(node.child)})`;
      case 'AND': return `AND(${astText(node.left)},${astText(node.right)})`;
      case 'OR': return `OR(${astText(node.left)},${astText(node.right)})`;
      case 'IMPLIES': return `IMPLIES(${astText(node.left)},${astText(node.right)})`;
      default: throw new Error(`Unknown AST node: ${String(node.type)}`);
    }
  }

  function parseFormula(input) {
    const tokenized = tokenize(input);
    if (!tokenized.ok) {
      return tokenized;
    }
    const tokens = tokenized.tokens;
    let index = 0;

    function current() {
      return tokens[index];
    }

    function fail(code, token) {
      const location = token || current();
      const failure = new Error(code);
      failure.formulaError = {
        code,
        offset: location.offset,
        token: location.value
      };
      throw failure;
    }

    function consume(type) {
      if (current().type !== type) {
        fail(`EXPECTED_${type}`, current());
      }
      const token = current();
      index += 1;
      return token;
    }

    function parsePrefix() {
      const token = current();
      if (token.type === 'ATOM') {
        index += 1;
        return { type: 'ATOM', name: token.value, offset: token.offset };
      }
      if (['NOT', 'BOX', 'DIAMOND'].includes(token.type)) {
        index += 1;
        if (current().type === 'EOF' || current().type === 'RPAREN') {
          fail('MISSING_OPERAND', current());
        }
        return { type: token.type, child: parsePrefix(), offset: token.offset };
      }
      if (token.type === 'LPAREN') {
        index += 1;
        if (current().type === 'RPAREN') {
          fail('EMPTY_PARENTHESES', current());
        }
        const node = parseImplication();
        if (current().type !== 'RPAREN') {
          fail('UNMATCHED_LEFT_PARENTHESIS', current());
        }
        consume('RPAREN');
        return node;
      }
      if (token.type === 'RPAREN') {
        fail('UNMATCHED_RIGHT_PARENTHESIS', token);
      }
      if (token.type === 'EOF') {
        fail('MISSING_OPERAND', token);
      }
      fail('EXPECTED_PREFIX', token);
      return null;
    }

    function parseConjunction() {
      let node = parsePrefix();
      while (current().type === 'AND') {
        const operator = consume('AND');
        node = { type: 'AND', left: node, right: parsePrefix(), offset: operator.offset };
      }
      return node;
    }

    function parseDisjunction() {
      let node = parseConjunction();
      while (current().type === 'OR') {
        const operator = consume('OR');
        node = { type: 'OR', left: node, right: parseConjunction(), offset: operator.offset };
      }
      return node;
    }

    function parseImplication() {
      const left = parseDisjunction();
      if (current().type === 'IMPLIES') {
        const operator = consume('IMPLIES');
        return { type: 'IMPLIES', left, right: parseImplication(), offset: operator.offset };
      }
      return left;
    }

    try {
      if (current().type === 'EOF') {
        fail('EMPTY_FORMULA', current());
      }
      const ast = parseImplication();
      if (current().type !== 'EOF') {
        const code = current().type === 'ATOM' || current().type === 'LPAREN'
          ? 'ADJACENT_FORMULAS'
          : 'UNEXPECTED_TOKEN';
        fail(code, current());
      }
      if (nodeDepth(ast) > MAX_FORMULA_DEPTH) {
        return errorResult(STATUS.FORMULA_ERROR, 'NESTING_LIMIT_EXCEEDED', {
          offset: input.length,
          maximum: MAX_FORMULA_DEPTH
        });
      }
      return {
        ok: true,
        ast,
        astText: astText(ast),
        normalized: normalizedFormula(ast),
        tokenCount: tokens.length - 1
      };
    } catch (error) {
      if (error && error.formulaError) {
        return errorResult(
          STATUS.FORMULA_ERROR,
          error.formulaError.code,
          { offset: error.formulaError.offset, token: error.formulaError.token }
        );
      }
      throw error;
    }
  }

  function evaluateAst(preparedModel, ast) {
    const rows = [];
    const points = preparedModel.points;

    function visit(node) {
      let result;
      let row;
      if (node.type === 'ATOM') {
        result = preparedModel.valuation[node.name].slice();
        row = {
          nodeType: 'ATOM',
          formula: node.name,
          operation: `V(${node.name})`,
          resultSet: result.slice()
        };
      } else if (node.child) {
        const operand = visit(node.child);
        if (node.type === 'NOT') {
          result = complementOf(points, operand);
          row = {
            nodeType: 'NOT',
            formula: normalizedFormula(node),
            operation: 'COMPLEMENT',
            operandSet: operand.slice(),
            resultSet: result.slice()
          };
        } else if (node.type === 'BOX') {
          result = interiorPrepared(preparedModel, operand);
          row = {
            nodeType: 'BOX',
            formula: normalizedFormula(node),
            operation: 'INTERIOR',
            operandSet: operand.slice(),
            resultSet: result.slice()
          };
        } else {
          result = closurePrepared(preparedModel, operand);
          row = {
            nodeType: 'DIAMOND',
            formula: normalizedFormula(node),
            operation: 'CLOSURE',
            operandSet: operand.slice(),
            resultSet: result.slice()
          };
        }
      } else {
        const left = visit(node.left);
        const right = visit(node.right);
        if (node.type === 'AND') {
          result = intersection(points, left, right);
        } else if (node.type === 'OR') {
          result = union(points, left, right);
        } else {
          result = union(points, complementOf(points, left), right);
        }
        row = {
          nodeType: node.type,
          formula: normalizedFormula(node),
          operation: node.type === 'AND'
            ? 'INTERSECTION'
            : node.type === 'OR' ? 'UNION' : 'COMPLEMENT_LEFT_UNION_RIGHT',
          leftSet: left.slice(),
          rightSet: right.slice(),
          resultSet: result.slice()
        };
      }
      row.index = rows.length + 1;
      rows.push(row);
      return result;
    }

    const truthSet = visit(ast);
    return { rows, truthSet };
  }

  function modelWithoutFormulaFailure(validation) {
    return {
      ok: false,
      status: validation.status,
      error: validation.error,
      topology: validation,
      evaluation: null,
      truthSet: null
    };
  }

  function evaluateFormula(model, formula) {
    const validation = validateTopology(model);
    if (!validation.ok) {
      return modelWithoutFormulaFailure(validation);
    }
    const invariantAudit = auditTopologyInvariantsPrepared(validation.model);
    if (!invariantAudit.ok) {
      return {
        ok: false,
        status: STATUS.INTERNAL_INVARIANT_FAILURE,
        error: invariantAudit.failures[0],
        topology: validation,
        evaluation: null,
        truthSet: null
      };
    }
    if (validation.model.selectedPoint === null) {
      return {
        ok: false,
        status: STATUS.INPUT_ERROR,
        error: { code: 'MISSING_SELECTED_POINT' },
        topology: validation,
        evaluation: null,
        truthSet: null
      };
    }
    const parsed = parseFormula(formula);
    if (!parsed.ok) {
      return {
        ok: false,
        status: STATUS.FORMULA_ERROR,
        error: parsed.error,
        topology: validation,
        evaluation: null,
        truthSet: null
      };
    }

    try {
      const evaluation = evaluateAst(validation.model, parsed.ast);
      const fullMask = (1 << validation.model.points.length) - 1;
      const truthMask = maskForSubset(validation.model.points, evaluation.truthSet);
      if ((truthMask & fullMask) !== truthMask) {
        return errorResult(STATUS.INTERNAL_INVARIANT_FAILURE, 'TRUTH_SET_OUTSIDE_X');
      }
      const trueAtPoint = evaluation.truthSet.includes(validation.model.selectedPoint);
      const trueThroughout = sameSubset(validation.model.points, evaluation.truthSet, validation.model.points);
      return {
        ok: true,
        status: trueAtPoint
          ? STATUS.TRUE_AT_SELECTED_POINT
          : STATUS.FALSE_AT_SELECTED_POINT,
        pointStatus: trueAtPoint
          ? STATUS.TRUE_AT_SELECTED_POINT
          : STATUS.FALSE_AT_SELECTED_POINT,
        modelStatus: trueThroughout
          ? STATUS.TRUE_THROUGHOUT_CURRENT_MODEL
          : STATUS.NOT_TRUE_THROUGHOUT_CURRENT_MODEL,
        topology: validation,
        model: validation.model,
        formula,
        normalized: parsed.normalized,
        ast: parsed.ast,
        astText: parsed.astText,
        rows: evaluation.rows,
        truthSet: evaluation.truthSet,
        selectedPoint: validation.model.selectedPoint,
        trueAtSelectedPoint: trueAtPoint,
        trueThroughoutCurrentModel: trueThroughout
      };
    } catch (error) {
      return {
        ok: false,
        status: STATUS.INTERNAL_INVARIANT_FAILURE,
        error: { code: 'EVALUATION_FAILURE', message: String(error && error.message ? error.message : error) },
        topology: validation,
        evaluation: null,
        truthSet: null
      };
    }
  }

  function atomsInAst(ast) {
    const found = new Set();
    (function walk(node) {
      if (node.type === 'ATOM') {
        found.add(node.name);
      } else if (node.child) {
        walk(node.child);
      } else {
        walk(node.left);
        walk(node.right);
      }
    }(ast));
    return ATOMS.filter((atom) => found.has(atom));
  }

  function checkAllValuations(model, formula) {
    const validation = validateTopology(model);
    if (!validation.ok) {
      return modelWithoutFormulaFailure(validation);
    }
    const invariantAudit = auditTopologyInvariantsPrepared(validation.model);
    if (!invariantAudit.ok) {
      return {
        ok: false,
        status: STATUS.INTERNAL_INVARIANT_FAILURE,
        error: invariantAudit.failures[0],
        topology: validation,
        truthSet: null
      };
    }
    const parsed = parseFormula(formula);
    if (!parsed.ok) {
      return {
        ok: false,
        status: STATUS.FORMULA_ERROR,
        error: parsed.error,
        topology: validation,
        truthSet: null
      };
    }
    const atoms = atomsInAst(parsed.ast);
    const subsets = powerSet(validation.model.points);
    const assignmentCount = subsets.length ** atoms.length;

    for (let assignmentIndex = 0; assignmentIndex < assignmentCount; assignmentIndex += 1) {
      let remainder = assignmentIndex;
      const candidate = copyModel(validation.model);
      const countervaluation = {};
      atoms.forEach((atom) => {
        const subset = subsets[remainder % subsets.length].slice();
        remainder = Math.floor(remainder / subsets.length);
        candidate.valuation[atom] = subset;
        countervaluation[atom] = subset.slice();
      });
      const evaluated = evaluateAst(candidate, parsed.ast);
      if (!sameSubset(candidate.points, evaluated.truthSet, candidate.points)) {
        return {
          ok: true,
          status: STATUS.COUNTERVALUATION_IN_CURRENT_TOPOLOGY,
          topology: validation,
          normalized: parsed.normalized,
          astText: parsed.astText,
          atoms,
          assignmentsChecked: assignmentIndex + 1,
          assignmentCount,
          countervaluation,
          truthSet: evaluated.truthSet,
          rows: evaluated.rows
        };
      }
    }

    return {
      ok: true,
      status: STATUS.ALL_VALUATIONS_TRUE_IN_CURRENT_TOPOLOGY,
      topology: validation,
      normalized: parsed.normalized,
      astText: parsed.astText,
      atoms,
      assignmentsChecked: assignmentCount,
      assignmentCount,
      countervaluation: null,
      truthSet: validation.model.points.slice()
    };
  }

  function modelSignature(model) {
    const inspected = inspectModel(model);
    if (!inspected.ok) {
      return null;
    }
    const prepared = inspected.model;
    return JSON.stringify({
      points: prepared.points,
      topology: prepared.topology,
      valuation: prepared.valuation,
      selectedPoint: prepared.selectedPoint
    });
  }

  function formatSet(subset) {
    return subset.length ? `{${subset.join(', ')}}` : '∅';
  }

  function formatTopology(topology) {
    return `{${topology.map(formatSet).join(', ')}}`;
  }

  class TopologyExplorerState {
    constructor(presetId) {
      this.language = 'zh';
      this.resetPresetId = Object.prototype.hasOwnProperty.call(PRESETS, presetId)
        ? presetId
        : 'SIERPINSKI-2';
      this.model = getPreset(this.resetPresetId);
      this.formula = this.model.formula;
      delete this.model.formula;
      this.validation = validateTopology(this.model);
      this.validatedSignature = this.validation.ok ? modelSignature(this.model) : null;
      this.evaluation = null;
      this.principle = null;
      this.messageKey = 'statusReady';
    }

    setLanguage(language) {
      if (language === 'zh' || language === 'en') {
        this.language = language;
      }
    }

    loadPreset(presetId) {
      const next = getPreset(presetId);
      if (!next) {
        return false;
      }
      this.resetPresetId = presetId;
      this.model = next;
      this.formula = next.formula;
      delete this.model.formula;
      this.validation = validateTopology(this.model);
      this.validatedSignature = this.validation.ok ? modelSignature(this.model) : null;
      this.evaluation = null;
      this.principle = null;
      this.messageKey = 'statusReady';
      return true;
    }

    reset() {
      this.loadPreset(this.resetPresetId);
    }

    invalidate() {
      this.model.id = 'CUSTOM';
      this.validation = null;
      this.validatedSignature = null;
      this.evaluation = null;
      this.principle = null;
      this.messageKey = 'statusChanged';
    }

    changePoints(points) {
      const nextPoints = POINT_IDS.filter((point) => points.includes(point));
      const projected = [];
      const keys = new Set();
      (Array.isArray(this.model.topology) ? this.model.topology : []).forEach((openSet) => {
        const nextOpen = nextPoints.filter((point) => openSet.includes(point));
        const key = nextOpen.join('|');
        if (!keys.has(key)) {
          keys.add(key);
          projected.push(nextOpen);
        }
      });
      projected.sort((left, right) => maskForSubset(nextPoints, left) - maskForSubset(nextPoints, right));
      this.model.points = nextPoints;
      this.model.topology = projected;
      ATOMS.forEach((atom) => {
        this.model.valuation[atom] = nextPoints.filter((point) => (
          this.model.valuation[atom].includes(point)
        ));
      });
      if (!nextPoints.includes(this.model.selectedPoint)) {
        this.model.selectedPoint = null;
      }
      this.invalidate();
    }

    setTopology(topology) {
      this.model.topology = topology.map((subset) => subset.slice());
      this.invalidate();
    }

    setValuation(atom, subset) {
      if (!ATOMS.includes(atom)) {
        return;
      }
      this.model.valuation[atom] = subset.slice();
      this.invalidate();
    }

    setSelectedPoint(point) {
      this.model.selectedPoint = point || null;
      this.invalidate();
    }

    setFormula(formula) {
      this.formula = formula;
      this.evaluation = null;
      this.principle = null;
      this.messageKey = this.isValidated() ? 'statusValid' : 'statusChanged';
    }

    validate() {
      this.validation = validateTopology(this.model);
      this.validatedSignature = this.validation.ok ? modelSignature(this.model) : null;
      this.evaluation = null;
      this.principle = null;
      this.messageKey = this.validation.ok ? 'statusValid' : 'statusInvalid';
      return this.validation;
    }

    isValidated() {
      return Boolean(
        this.validation
        && this.validation.ok
        && this.validatedSignature
        && this.validatedSignature === modelSignature(this.model)
      );
    }

    evaluate() {
      if (!this.isValidated()) {
        this.evaluation = errorResult(STATUS.INPUT_ERROR, 'MODEL_NOT_VALIDATED');
      } else {
        this.evaluation = evaluateFormula(this.model, this.formula);
      }
      this.principle = null;
      this.messageKey = this.evaluation.ok
        ? 'statusEvaluated'
        : this.evaluation.status === STATUS.FORMULA_ERROR ? 'statusFormulaError' : 'statusInvalid';
      return this.evaluation;
    }

    checkAllValuations() {
      if (!this.isValidated()) {
        this.principle = errorResult(STATUS.INPUT_ERROR, 'MODEL_NOT_VALIDATED');
      } else {
        this.principle = checkAllValuations(this.model, this.formula);
      }
      this.evaluation = null;
      this.messageKey = this.principle.ok
        ? 'statusEnumerated'
        : this.principle.status === STATUS.FORMULA_ERROR ? 'statusFormulaError' : 'statusInvalid';
      return this.principle;
    }

    snapshot() {
      return {
        language: this.language,
        resetPresetId: this.resetPresetId,
        model: copyModel(this.model),
        formula: this.formula,
        validationStatus: this.validation ? this.validation.status : null,
        validatedSignature: this.validatedSignature,
        evaluation: this.evaluation ? JSON.parse(JSON.stringify(this.evaluation)) : null,
        principle: this.principle ? JSON.parse(JSON.stringify(this.principle)) : null
      };
    }
  }

  const api = {
    STATUS,
    POINT_IDS,
    ATOMS,
    PRESETS,
    MAX_FORMULA_TOKENS,
    MAX_FORMULA_DEPTH,
    copyModel,
    getPreset,
    powerSet,
    canonicalSubset,
    sameSubset,
    isSubset,
    union,
    intersection,
    complementOf,
    inspectModel,
    validateTopology,
    interior,
    closure,
    interiorPrepared,
    closurePrepared,
    closureByClosedSupersetsPrepared,
    tokenize,
    parseFormula,
    normalizedFormula,
    astText,
    evaluateAst,
    evaluateFormula,
    checkAllValuations,
    auditTopologyInvariants,
    auditTopologyInvariantsPrepared,
    modelSignature,
    formatSet,
    formatTopology,
    TopologyExplorerState
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (globalScope) {
    globalScope.TopologyExplorer = api;
  }
}(typeof window !== 'undefined' ? window : globalThis));
