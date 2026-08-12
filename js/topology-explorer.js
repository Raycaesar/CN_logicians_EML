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

  const UI_TEXT = Object.freeze({
    zh: Object.freeze({
      layer: '现代有限模型 / MODERN FINITE MODEL',
      title: '有限拓扑语义探索器',
      intro: '这是后来的有限拓扑语义计算，不是汤璅真 1938 年欧氏平面构造的有限化复制。',
      modelEditor: '模型 M = (X, τ, V)',
      preset: '预设有限空间',
      custom: '自定义编辑状态',
      carrier: '载体 X（1–5 个点）',
      opens: '开集族 τ（从 P(X) 中选择）',
      valuation: '赋值 V（选择每个原子在哪些点为真）',
      selectedPoint: '选定点 x',
      choosePoint: '— 请选点 —',
      validate: '验证模型',
      reset: '恢复当前预设',
      formulaSection: '公式与计算',
      formula: '公式',
      grammar: '允许 p、q、r、¬、∧、∨、→、□、◇ 和括号；也可用 ! & | -> [] <>。',
      parsePreview: '规范化预览',
      operators: '插入算子',
      examples: '示例公式',
      evaluate: '计算当前赋值',
      allValuations: '枚举本有限拓扑中的所有相关赋值',
      quantifier: '全赋值检查只量化公式中出现的原子，且只针对当前有限拓扑；它不声称所有拓扑空间上的模态有效性。',
      statusReady: '预设模型已通过拓扑验证。',
      statusChanged: '模型已更改；请重新验证。',
      statusValid: 'τ 是 X 上的拓扑。',
      statusInvalid: '模型未通过验证。',
      statusEvaluated: '已计算当前模型与赋值。',
      statusEnumerated: '已完成当前有限拓扑中的全赋值检查。',
      statusFormulaError: '公式无法解析；未生成部分真值结果。',
      output: '计算记录',
      topologyStatus: '拓扑验证',
      modelSummary: '当前模型',
      setCalculations: '原子赋值的内部与闭包',
      atom: '原子',
      set: '集合 A',
      interior: 'Int(A)',
      closure: 'Cl(A)',
      normalized: '规范化公式',
      syntaxTree: '语法树',
      trace: '子公式的后序计算',
      step: '步骤',
      subformula: '子公式',
      operation: '运算',
      inputs: '输入集合',
      result: '结果集合',
      finalTruthSet: '最终真值集',
      pointResult: '选定点结果',
      modelResult: '当前模型整体结果',
      truePoint: '公式在选定点为真。',
      falsePoint: '公式在选定点为假。',
      trueThroughout: '公式在当前模型的每个点都为真。',
      notThroughout: '公式并非在当前模型的每个点都为真。',
      currentValuationScope: '上述结果只针对当前模型中的当前赋值。',
      allResult: '本有限拓扑的全赋值结果',
      assignments: '检查的赋值数',
      allHold: '公式对其中出现的原子在这一固定有限拓扑的每个赋值下都处处为真。',
      counterexample: '在这一固定有限拓扑中找到了第一个反例赋值。',
      countervaluation: '反例赋值',
      errorOffset: '源文位置',
      noResult: '验证模型后可进行公式计算。',
      operationNames: Object.freeze({
        'V(p)': 'V(p)', 'V(q)': 'V(q)', 'V(r)': 'V(r)',
        COMPLEMENT: '补集', INTERSECTION: '交集', UNION: '并集',
        COMPLEMENT_LEFT_UNION_RIGHT: '左集补集与右集的并集',
        INTERIOR: '内部', CLOSURE: '闭包'
      })
    }),
    en: Object.freeze({
      layer: 'MODERN FINITE MODEL',
      title: 'Finite topological semantics explorer',
      intro: "This is a later finite-topology semantics calculation, not a finite replica of Tang's 1938 Euclidean-plane construction.",
      modelEditor: 'Model M = (X, τ, V)',
      preset: 'Preset finite space',
      custom: 'Custom edited state',
      carrier: 'Carrier X (1–5 points)',
      opens: 'Open-set family τ (choose from P(X))',
      valuation: 'Valuation V (select the points where each atom is true)',
      selectedPoint: 'Selected point x',
      choosePoint: '— choose a point —',
      validate: 'Validate model',
      reset: 'Restore current preset',
      formulaSection: 'Formula and calculation',
      formula: 'Formula',
      grammar: 'Use p, q, r, ¬, ∧, ∨, →, □, ◇, and parentheses; aliases ! & | -> [] <> are also accepted.',
      parsePreview: 'Normalized preview',
      operators: 'Insert operator',
      examples: 'Example formulas',
      evaluate: 'Evaluate current valuation',
      allValuations: 'Enumerate all relevant valuations in this finite topology',
      quantifier: 'The all-valuation check quantifies only over atoms occurring in the formula and only in this fixed finite topology; it makes no claim of modal validity over all topological spaces.',
      statusReady: 'The preset model passed topology validation.',
      statusChanged: 'The model changed; validate it again.',
      statusValid: 'τ is a topology on X.',
      statusInvalid: 'The model did not pass validation.',
      statusEvaluated: 'The current model and valuation were evaluated.',
      statusEnumerated: 'The all-valuation check for this finite topology is complete.',
      statusFormulaError: 'The formula could not be parsed; no partial truth result was produced.',
      output: 'Calculation record',
      topologyStatus: 'Topology validation',
      modelSummary: 'Current model',
      setCalculations: 'Interiors and closures of atom valuations',
      atom: 'Atom', set: 'Set A', interior: 'Int(A)', closure: 'Cl(A)',
      normalized: 'Normalized formula', syntaxTree: 'Syntax tree',
      trace: 'Postorder subformula calculation',
      step: 'Step', subformula: 'Subformula', operation: 'Operation',
      inputs: 'Input set(s)', result: 'Result set',
      finalTruthSet: 'Final truth set', pointResult: 'Selected-point result',
      modelResult: 'Whole current-model result',
      truePoint: 'The formula is true at the selected point.',
      falsePoint: 'The formula is false at the selected point.',
      trueThroughout: 'The formula is true at every point in the current model.',
      notThroughout: 'The formula is not true at every point in the current model.',
      currentValuationScope: 'The results above are for the current valuation in this model only.',
      allResult: 'All-valuation result for this finite topology',
      assignments: 'Valuations checked',
      allHold: 'The formula is true for every valuation of its occurring atoms in this fixed finite topology.',
      counterexample: 'A first countervaluation was found in this fixed finite topology.',
      countervaluation: 'Countervaluation', errorOffset: 'Source offset',
      noResult: 'Validate the model to enable formula calculation.',
      operationNames: Object.freeze({
        'V(p)': 'V(p)', 'V(q)': 'V(q)', 'V(r)': 'V(r)',
        COMPLEMENT: 'complement', INTERSECTION: 'intersection', UNION: 'union',
        COMPLEMENT_LEFT_UNION_RIGHT: 'complement of left, union right',
        INTERIOR: 'interior', CLOSURE: 'closure'
      })
    })
  });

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

  function createElement(documentRef, tag, className, text) {
    const node = documentRef.createElement(tag);
    if (className) {
      node.className = className;
    }
    if (text !== undefined) {
      node.textContent = text;
    }
    return node;
  }

  function appendLabeledControl(documentRef, parent, labelText, control) {
    const label = createElement(documentRef, 'label', 'topology-field-label');
    const text = createElement(documentRef, 'span', 'topology-field-label__text', labelText);
    label.htmlFor = control.id;
    label.append(text, control);
    parent.append(label);
    return { label, text };
  }

  class TopologyExplorerController {
    constructor(root, options) {
      if (!root || typeof root.append !== 'function') {
        throw new Error('The topology explorer requires a DOM root.');
      }
      this.root = root;
      this.document = root.ownerDocument || globalScope.document;
      Object.keys(PRESETS).forEach((presetId) => {
        const audit = auditTopologyInvariants(getPreset(presetId));
        if (!audit.ok) {
          throw new Error(`Preset invariant failure: ${presetId}:${audit.error.code}`);
        }
      });
      this.state = new TopologyExplorerState((options && options.presetId) || 'SIERPINSKI-2');
      this.state.setLanguage((options && options.language) || 'zh');
      this.refs = {};
      this.build();
      this.render();
    }

    t() {
      return UI_TEXT[this.state.language];
    }

    build() {
      const d = this.document;
      const r = this.refs;
      this.root.replaceChildren();
      this.root.classList.add('topology-explorer');

      r.header = createElement(d, 'header', 'topology-explorer__header');
      r.layer = createElement(d, 'p', 'topology-layer-label');
      r.title = createElement(d, 'h3', 'topology-explorer__title');
      r.title.id = 'topology-explorer-title';
      r.intro = createElement(d, 'p', 'topology-explorer__intro');
      r.header.append(r.layer, r.title, r.intro);

      r.workspace = createElement(d, 'div', 'topology-workspace');
      const modelSection = createElement(d, 'section', 'topology-editor');
      r.modelTitle = createElement(d, 'h4');
      modelSection.append(r.modelTitle);

      r.preset = createElement(d, 'select');
      r.preset.id = 'topology-preset';
      const customOption = createElement(d, 'option');
      customOption.value = 'CUSTOM';
      customOption.disabled = true;
      r.preset.append(customOption);
      Object.keys(PRESETS).forEach((id) => {
        const option = createElement(d, 'option', null, id);
        option.value = id;
        r.preset.append(option);
      });
      ({ label: r.presetLabel, text: r.presetLabelText } = appendLabeledControl(
        d, modelSection, '', r.preset
      ));

      r.pointsFieldset = createElement(d, 'fieldset', 'topology-choice-group');
      r.pointsLegend = createElement(d, 'legend');
      r.pointsFieldset.append(r.pointsLegend);
      r.pointControls = new Map();
      POINT_IDS.forEach((point) => {
        const wrapper = createElement(d, 'label', 'topology-inline-choice');
        const input = createElement(d, 'input');
        input.type = 'checkbox';
        input.value = point;
        input.id = `topology-point-${point}`;
        wrapper.append(input, d.createTextNode(point));
        r.pointsFieldset.append(wrapper);
        r.pointControls.set(point, input);
        input.addEventListener('change', () => {
          this.state.changePoints(POINT_IDS.filter((id) => r.pointControls.get(id).checked));
          this.render();
        });
      });
      modelSection.append(r.pointsFieldset);

      r.opensFieldset = createElement(d, 'fieldset', 'topology-choice-group topology-open-editor');
      r.opensLegend = createElement(d, 'legend');
      r.opensList = createElement(d, 'div', 'topology-subset-grid');
      r.opensFieldset.append(r.opensLegend, r.opensList);
      modelSection.append(r.opensFieldset);

      r.valuationFieldset = createElement(d, 'fieldset', 'topology-choice-group');
      r.valuationLegend = createElement(d, 'legend');
      r.valuationGrid = createElement(d, 'div', 'topology-valuation-grid');
      r.valuationFieldset.append(r.valuationLegend, r.valuationGrid);
      modelSection.append(r.valuationFieldset);

      r.selectedPoint = createElement(d, 'select');
      r.selectedPoint.id = 'topology-selected-point';
      ({ label: r.selectedLabel, text: r.selectedLabelText } = appendLabeledControl(
        d, modelSection, '', r.selectedPoint
      ));

      const modelActions = createElement(d, 'div', 'topology-actions');
      r.validateButton = createElement(d, 'button', 'topology-primary-action');
      r.validateButton.type = 'button';
      r.resetButton = createElement(d, 'button', 'topology-secondary-action');
      r.resetButton.type = 'button';
      modelActions.append(r.validateButton, r.resetButton);
      modelSection.append(modelActions);

      const formulaSection = createElement(d, 'section', 'topology-formula-editor');
      r.formulaTitle = createElement(d, 'h4');
      formulaSection.append(r.formulaTitle);
      r.formulaInput = createElement(d, 'input', 'topology-formula-input');
      r.formulaInput.id = 'topology-formula';
      r.formulaInput.type = 'text';
      r.formulaInput.maxLength = 512;
      r.formulaInput.spellcheck = false;
      r.formulaInput.autocomplete = 'off';
      r.formulaInput.setAttribute('aria-describedby', 'topology-grammar topology-parse-preview');
      ({ label: r.formulaLabel, text: r.formulaLabelText } = appendLabeledControl(
        d, formulaSection, '', r.formulaInput
      ));
      r.grammar = createElement(d, 'p', 'topology-help');
      r.grammar.id = 'topology-grammar';
      r.parsePreview = createElement(d, 'p', 'topology-parse-preview');
      r.parsePreview.id = 'topology-parse-preview';
      formulaSection.append(r.grammar, r.parsePreview);

      r.operatorLabel = createElement(d, 'p', 'topology-control-label');
      const operatorGroup = createElement(d, 'div', 'topology-operator-buttons');
      operatorGroup.setAttribute('role', 'group');
      r.operatorButtons = [];
      ['¬', '∧', '∨', '→', '□', '◇', '(', ')'].forEach((operator) => {
        const button = createElement(d, 'button', 'topology-operator-button', operator);
        button.type = 'button';
        button.dataset.operator = operator;
        button.addEventListener('click', () => this.insertOperator(operator));
        operatorGroup.append(button);
        r.operatorButtons.push(button);
      });
      formulaSection.append(r.operatorLabel, operatorGroup);

      r.exampleLabel = createElement(d, 'p', 'topology-control-label');
      const exampleGroup = createElement(d, 'div', 'topology-example-buttons');
      exampleGroup.setAttribute('role', 'group');
      ['□p', '□◇p', '□p→p', 'p→□◇p'].forEach((formula) => {
        const button = createElement(d, 'button', 'topology-example-button', formula);
        button.type = 'button';
        button.addEventListener('click', () => {
          this.state.setFormula(formula);
          this.render();
          r.formulaInput.focus();
        });
        exampleGroup.append(button);
      });
      formulaSection.append(r.exampleLabel, exampleGroup);

      const formulaActions = createElement(d, 'div', 'topology-actions');
      r.evaluateButton = createElement(d, 'button', 'topology-primary-action');
      r.evaluateButton.type = 'button';
      r.allValuationsButton = createElement(d, 'button', 'topology-secondary-action');
      r.allValuationsButton.type = 'button';
      formulaActions.append(r.evaluateButton, r.allValuationsButton);
      formulaSection.append(formulaActions);
      r.quantifier = createElement(d, 'p', 'topology-quantifier-note');
      formulaSection.append(r.quantifier);

      r.workspace.append(modelSection, formulaSection);
      r.status = createElement(d, 'p', 'topology-live-status');
      r.status.setAttribute('role', 'status');
      r.status.setAttribute('aria-live', 'polite');
      r.status.setAttribute('aria-atomic', 'true');
      r.error = createElement(d, 'p', 'topology-error');
      r.error.id = 'topology-error';
      r.error.setAttribute('role', 'alert');
      r.output = createElement(d, 'section', 'topology-output');
      r.outputTitle = createElement(d, 'h4');
      r.outputTitle.id = 'topology-output-title';
      r.output.setAttribute('aria-labelledby', r.outputTitle.id);
      r.outputBody = createElement(d, 'div');
      r.output.append(r.outputTitle, r.outputBody);
      this.root.append(r.header, r.workspace, r.status, r.error, r.output);

      r.preset.addEventListener('change', () => {
        this.state.loadPreset(r.preset.value);
        this.render();
      });
      r.selectedPoint.addEventListener('change', () => {
        this.state.setSelectedPoint(r.selectedPoint.value);
        this.render();
      });
      r.validateButton.addEventListener('click', () => {
        this.state.validate();
        this.render();
      });
      r.resetButton.addEventListener('click', () => {
        this.state.reset();
        this.render();
      });
      r.formulaInput.addEventListener('input', () => {
        this.state.setFormula(r.formulaInput.value);
        this.renderResultOnly();
      });
      r.evaluateButton.addEventListener('click', () => {
        this.state.evaluate();
        this.render();
      });
      r.allValuationsButton.addEventListener('click', () => {
        this.state.checkAllValuations();
        this.render();
      });
    }

    insertOperator(operator) {
      const input = this.refs.formulaInput;
      const start = Number.isInteger(input.selectionStart) ? input.selectionStart : input.value.length;
      const end = Number.isInteger(input.selectionEnd) ? input.selectionEnd : start;
      const next = `${input.value.slice(0, start)}${operator}${input.value.slice(end)}`;
      this.state.setFormula(next);
      input.value = next;
      const position = start + operator.length;
      input.focus();
      if (typeof input.setSelectionRange === 'function') {
        input.setSelectionRange(position, position);
      }
      this.renderResultOnly();
    }

    renderStaticLabels() {
      const t = this.t();
      const r = this.refs;
      r.layer.textContent = t.layer;
      r.title.textContent = t.title;
      r.intro.textContent = t.intro;
      r.modelTitle.textContent = t.modelEditor;
      r.presetLabelText.textContent = t.preset;
      r.pointsLegend.textContent = t.carrier;
      r.opensLegend.textContent = t.opens;
      r.valuationLegend.textContent = t.valuation;
      r.selectedLabelText.textContent = t.selectedPoint;
      r.validateButton.textContent = t.validate;
      r.resetButton.textContent = t.reset;
      r.formulaTitle.textContent = t.formulaSection;
      r.formulaLabelText.textContent = t.formula;
      r.grammar.textContent = t.grammar;
      r.operatorLabel.textContent = t.operators;
      r.exampleLabel.textContent = t.examples;
      r.evaluateButton.textContent = t.evaluate;
      r.allValuationsButton.textContent = t.allValuations;
      r.quantifier.textContent = t.quantifier;
      r.outputTitle.textContent = t.output;
      r.preset.options[0].textContent = t.custom;
      r.operatorButtons.forEach((button) => {
        button.setAttribute('aria-label', `${t.operators}: ${button.dataset.operator}`);
      });
    }

    renderModelEditors() {
      const d = this.document;
      const r = this.refs;
      const model = this.state.model;
      r.preset.value = model.id === 'CUSTOM' ? 'CUSTOM' : this.state.resetPresetId;
      POINT_IDS.forEach((point) => {
        r.pointControls.get(point).checked = model.points.includes(point);
      });

      r.opensList.replaceChildren();
      const openKeys = new Set(model.topology.map((subset) => subsetKey(model.points, subset)));
      const availableSubsets = powerSet(model.points);
      r.opensLegend.textContent = `${this.t().opens} (${openKeys.size}/${availableSubsets.length})`;
      r.openControls = new Map();
      availableSubsets.forEach((subset) => {
        const key = subsetKey(model.points, subset);
        const label = createElement(d, 'label', 'topology-subset-choice');
        const input = createElement(d, 'input');
        input.type = 'checkbox';
        input.checked = openKeys.has(key);
        input.value = key;
        input.id = `topology-open-${key}`;
        r.openControls.set(key, input);
        input.addEventListener('change', () => {
          const chosen = Array.from(r.opensList.querySelectorAll('input:checked'))
            .map((control) => subsetForMask(model.points, Number(control.value)));
          this.state.setTopology(chosen);
          this.render();
          const replacement = this.refs.openControls.get(key);
          if (replacement) replacement.focus();
        });
        label.append(input, d.createTextNode(formatSet(subset)));
        r.opensList.append(label);
      });

      r.valuationGrid.replaceChildren();
      r.valuationControls = new Map();
      ATOMS.forEach((atom) => {
        const row = createElement(d, 'fieldset', 'topology-valuation-row');
        const legend = createElement(
          d,
          'legend',
          null,
          `V(${atom}) (${model.valuation[atom].length}/${model.points.length})`
        );
        row.append(legend);
        model.points.forEach((point) => {
          const label = createElement(d, 'label', 'topology-inline-choice');
          const input = createElement(d, 'input');
          input.type = 'checkbox';
          input.checked = model.valuation[atom].includes(point);
          input.value = point;
          r.valuationControls.set(`${atom}:${point}`, input);
          input.addEventListener('change', () => {
            const subset = Array.from(row.querySelectorAll('input:checked')).map((control) => control.value);
            this.state.setValuation(atom, subset);
            this.render();
            const replacement = this.refs.valuationControls.get(`${atom}:${point}`);
            if (replacement) replacement.focus();
          });
          label.append(input, d.createTextNode(point));
          row.append(label);
        });
        r.valuationGrid.append(row);
      });

      r.selectedPoint.replaceChildren();
      const blank = createElement(d, 'option', null, this.t().choosePoint);
      blank.value = '';
      r.selectedPoint.append(blank);
      model.points.forEach((point) => {
        const option = createElement(d, 'option', null, point);
        option.value = point;
        r.selectedPoint.append(option);
      });
      r.selectedPoint.value = model.selectedPoint || '';
      r.formulaInput.value = this.state.formula;
    }

    renderResultOnly() {
      this.renderParsePreview();
      this.renderStatusAndOutput();
      this.updateControlState();
    }

    renderParsePreview() {
      const parsed = parseFormula(this.state.formula);
      this.refs.parsePreview.textContent = parsed.ok
        ? `${this.t().parsePreview}: ${parsed.normalized}`
        : `${STATUS.FORMULA_ERROR}: ${this.formatError(parsed.error)}`;
    }

    updateControlState() {
      const validated = this.state.isValidated();
      this.refs.evaluateButton.disabled = !validated || !this.state.model.selectedPoint;
      this.refs.allValuationsButton.disabled = !validated;
    }

    appendDefinitionList(parent, entries) {
      const d = this.document;
      const list = createElement(d, 'dl', 'topology-definition-list');
      entries.forEach(([term, description]) => {
        list.append(createElement(d, 'dt', null, term), createElement(d, 'dd', null, description));
      });
      parent.append(list);
    }

    renderValidationOutput(parent) {
      const d = this.document;
      const t = this.t();
      const validation = this.state.validation;
      const status = createElement(d, 'section', 'topology-result-block');
      status.append(createElement(d, 'h5', null, t.topologyStatus));
      status.append(createElement(
        d,
        'p',
        'topology-machine-status',
        validation ? validation.status : t.noResult
      ));
      const displayModel = validation && validation.ok ? validation.model : this.state.model;
      this.appendDefinitionList(status, [
        ['X', formatSet(displayModel.points)],
        ['τ', formatTopology(displayModel.topology)],
        ['V', ATOMS.map((atom) => `${atom}↦${formatSet(displayModel.valuation[atom])}`).join('; ')],
        ['x', displayModel.selectedPoint || '—']
      ]);
      if (!validation) {
        parent.append(status);
        return;
      }
      if (!validation.ok) {
        status.append(createElement(d, 'p', 'topology-error-detail', this.formatError(validation.error)));
        parent.append(status);
        return;
      }
      const model = validation.model;
      parent.append(status);

      const calculations = createElement(d, 'section', 'topology-result-block');
      calculations.append(createElement(d, 'h5', null, t.setCalculations));
      const table = createElement(d, 'table', 'topology-result-table');
      const head = createElement(d, 'thead');
      const headRow = createElement(d, 'tr');
      [t.atom, t.set, t.interior, t.closure].forEach((label) => headRow.append(createElement(d, 'th', null, label)));
      head.append(headRow);
      const body = createElement(d, 'tbody');
      ATOMS.forEach((atom) => {
        const row = createElement(d, 'tr');
        const value = model.valuation[atom];
        [atom, formatSet(value), formatSet(interiorPrepared(model, value)), formatSet(closurePrepared(model, value))]
          .forEach((valueText) => row.append(createElement(d, 'td', null, valueText)));
        body.append(row);
      });
      table.append(head, body);
      const scroller = createElement(d, 'div', 'topology-table-scroll');
      scroller.tabIndex = 0;
      scroller.append(table);
      calculations.append(scroller);
      parent.append(calculations);
    }

    formatRowInputs(row) {
      if (row.operandSet) {
        return formatSet(row.operandSet);
      }
      if (row.leftSet && row.rightSet) {
        return `${formatSet(row.leftSet)} ; ${formatSet(row.rightSet)}`;
      }
      return '—';
    }

    renderEvaluation(parent, result) {
      const d = this.document;
      const t = this.t();
      const section = createElement(d, 'section', 'topology-result-block topology-formula-result');
      if (!result.ok) {
        section.append(createElement(d, 'p', 'topology-machine-status', result.status));
        section.append(createElement(d, 'p', 'topology-error-detail', this.formatError(result.error)));
        parent.append(section);
        return;
      }
      this.appendDefinitionList(section, [
        [t.normalized, result.normalized],
        [t.finalTruthSet, formatSet(result.truthSet)],
        [t.pointResult, `${result.pointStatus} — ${result.trueAtSelectedPoint ? t.truePoint : t.falsePoint}`],
        [t.modelResult, `${result.modelStatus} — ${result.trueThroughoutCurrentModel ? t.trueThroughout : t.notThroughout}`]
      ]);
      section.append(createElement(d, 'p', 'topology-scope-note', t.currentValuationScope));
      const details = createElement(d, 'details', 'topology-trace');
      details.open = true;
      const summary = createElement(d, 'summary', null, `${t.trace} — ${t.syntaxTree}: ${result.astText}`);
      const table = createElement(d, 'table', 'topology-result-table');
      const head = createElement(d, 'thead');
      const headRow = createElement(d, 'tr');
      [t.step, t.subformula, t.operation, t.inputs, t.result].forEach((label) => headRow.append(createElement(d, 'th', null, label)));
      head.append(headRow);
      const body = createElement(d, 'tbody');
      result.rows.forEach((item) => {
        const row = createElement(d, 'tr');
        [
          String(item.index), item.formula,
          t.operationNames[item.operation] || item.operation,
          this.formatRowInputs(item), formatSet(item.resultSet)
        ].forEach((value) => row.append(createElement(d, 'td', null, value)));
        body.append(row);
      });
      table.append(head, body);
      const scroller = createElement(d, 'div', 'topology-table-scroll');
      scroller.tabIndex = 0;
      scroller.append(table);
      details.append(summary, scroller);
      section.append(details);
      parent.append(section);
    }

    renderPrinciple(parent, result) {
      const d = this.document;
      const t = this.t();
      const section = createElement(d, 'section', 'topology-result-block topology-principle-result');
      section.append(createElement(d, 'h5', null, t.allResult));
      if (!result.ok) {
        section.append(createElement(d, 'p', 'topology-machine-status', result.status));
        section.append(createElement(d, 'p', 'topology-error-detail', this.formatError(result.error)));
        parent.append(section);
        return;
      }
      const description = result.status === STATUS.ALL_VALUATIONS_TRUE_IN_CURRENT_TOPOLOGY
        ? t.allHold
        : t.counterexample;
      section.append(createElement(d, 'p', 'topology-machine-status', result.status));
      section.append(createElement(d, 'p', null, description));
      this.appendDefinitionList(section, [
        [t.normalized, result.normalized],
        [t.assignments, `${result.assignmentsChecked} / ${result.assignmentCount}`]
      ]);
      if (result.countervaluation) {
        this.appendDefinitionList(section, [[
          t.countervaluation,
          Object.entries(result.countervaluation)
            .map(([atom, subset]) => `${atom}↦${formatSet(subset)}`)
            .join('; ')
        ], [t.finalTruthSet, formatSet(result.truthSet)]]);
      }
      parent.append(section);
    }

    formatError(error) {
      if (!error) {
        return '';
      }
      let text = error.code;
      if (error.witness) {
        const symbol = error.code === 'NOT_CLOSED_UNDER_UNIONS' ? '∪' : '∩';
        text += `: ${formatSet(error.witness.left)} ${symbol} ${formatSet(error.witness.right)} = ${formatSet(error.witness.result)}`;
      }
      if (Number.isInteger(error.offset)) {
        text += `; ${this.t().errorOffset}: ${error.offset}`;
      }
      return text;
    }

    setDescriptionToken(control, token, enabled) {
      const current = (control.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter(Boolean);
      const tokens = new Set(current);
      if (enabled) {
        tokens.add(token);
      } else {
        tokens.delete(token);
      }
      if (tokens.size) {
        control.setAttribute('aria-describedby', [...tokens].join(' '));
      } else {
        control.removeAttribute('aria-describedby');
      }
    }

    clearErrorAssociations() {
      const r = this.refs;
      [r.pointsFieldset, r.opensFieldset, r.valuationFieldset, r.selectedPoint, r.formulaInput]
        .forEach((control) => {
          control.removeAttribute('aria-invalid');
          this.setDescriptionToken(control, r.error.id, false);
        });
    }

    modelErrorTarget(error) {
      const r = this.refs;
      const code = String(error && error.code ? error.code : '').split(':')[0];
      const field = String(error && error.field ? error.field : '');
      if (field.startsWith('topology.')) {
        return r.opensFieldset;
      }
      if (field.startsWith('valuation.')) {
        return r.valuationFieldset;
      }
      if (field === 'selectedPoint') {
        return r.selectedPoint;
      }

      const pointCodes = new Set([
        'MODEL_NOT_OBJECT', 'POINT_SET_NOT_ARRAY', 'EMPTY_POINT_SET',
        'POINT_SET_TOO_LARGE', 'UNSAFE_POINT_IDENTIFIER', 'DUPLICATE_POINT_IDENTIFIER'
      ]);
      const topologyCodes = new Set([
        'TOPOLOGY_NOT_ARRAY', 'SUBSET_POINT_OUTSIDE_X', 'DUPLICATE_OPEN_SET',
        'MISSING_EMPTY_SET', 'MISSING_WHOLE_SET', 'NOT_CLOSED_UNDER_UNIONS',
        'NOT_CLOSED_UNDER_INTERSECTIONS', 'OPEN_SET_OUTSIDE_X'
      ]);
      const valuationCodes = new Set([
        'VALUATION_NOT_OBJECT', 'MISSING_VALUATION', 'VALUATION_POINT_OUTSIDE_X',
        'VALUATION_OUTSIDE_X'
      ]);
      const selectedPointCodes = new Set([
        'MISSING_SELECTED_POINT', 'SELECTED_POINT_OUTSIDE_X'
      ]);
      if (pointCodes.has(code)) return r.pointsFieldset;
      if (topologyCodes.has(code)) return r.opensFieldset;
      if (valuationCodes.has(code)) return r.valuationFieldset;
      if (selectedPointCodes.has(code)) return r.selectedPoint;
      if (code === 'SUBSET_NOT_ARRAY' || code === 'DUPLICATE_SUBSET_MEMBER') {
        return field.startsWith('valuation.') ? r.valuationFieldset : r.opensFieldset;
      }
      return null;
    }

    applyErrorAssociation(error, source) {
      this.clearErrorAssociations();
      if (!error) {
        return;
      }
      const target = source === 'formula' ? this.refs.formulaInput : this.modelErrorTarget(error);
      if (!target) {
        return;
      }
      target.setAttribute('aria-invalid', 'true');
      this.setDescriptionToken(target, this.refs.error.id, true);
    }

    renderStatusAndOutput() {
      const r = this.refs;
      const t = this.t();
      r.status.textContent = t[this.state.messageKey] || '';
      const errorResultValue = (this.state.evaluation && !this.state.evaluation.ok && this.state.evaluation)
        || (this.state.principle && !this.state.principle.ok && this.state.principle)
        || (this.state.validation && !this.state.validation.ok && this.state.validation);
      const activeError = errorResultValue ? errorResultValue.error : null;
      const errorSource = errorResultValue && errorResultValue.status === STATUS.FORMULA_ERROR
        ? 'formula'
        : 'model';
      r.error.textContent = activeError ? this.formatError(activeError) : '';
      r.error.hidden = !activeError;
      this.applyErrorAssociation(activeError, errorSource);
      r.outputBody.replaceChildren();
      this.renderValidationOutput(r.outputBody);
      if (this.state.evaluation) {
        this.renderEvaluation(r.outputBody, this.state.evaluation);
      }
      if (this.state.principle) {
        this.renderPrinciple(r.outputBody, this.state.principle);
      }
    }

    render() {
      this.renderStaticLabels();
      this.renderModelEditors();
      this.renderParsePreview();
      this.renderStatusAndOutput();
      this.updateControlState();
    }

    setLanguage(language) {
      const before = JSON.stringify({
        model: this.state.model,
        formula: this.state.formula,
        evaluation: this.state.evaluation,
        principle: this.state.principle
      });
      this.state.setLanguage(language);
      this.render();
      const after = JSON.stringify({
        model: this.state.model,
        formula: this.state.formula,
        evaluation: this.state.evaluation,
        principle: this.state.principle
      });
      if (before !== after) {
        throw new Error('Language switching changed topology state.');
      }
    }

    getSnapshot() {
      return this.state.snapshot();
    }
  }

  function createExplorer(root, options) {
    return new TopologyExplorerController(root, options || {});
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
    UI_TEXT,
    TopologyExplorerState,
    TopologyExplorerController,
    createExplorer
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (globalScope) {
    globalScope.TopologyExplorer = api;
  }
}(typeof window !== 'undefined' ? window : globalThis));
