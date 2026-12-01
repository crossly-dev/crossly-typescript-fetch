import { exists, mapValues } from '../../runtime.ts';
export interface CreateDetectedEventRuleRequest {
  name: string;
  enabled?: boolean;
  /**
   * Evaluation position, lowest first; omit on create to auto-place.
   */
  order?: number;
  /**
   * { kinds: DetectedEventKind[], platforms?, accounts?, apps?, tags?, itemIds? }
   */
  filter: { [key: string]: any; };
  /**
   * Condition AST: { and } | { or } | { not } | { const } | { field, op, value? }
   */
  when?: { [key: string]: any; };
  /**
   * Actions: { type, params? }
   */
  then: Array<{ [key: string]: any; }>;
  _else?: Array<{ [key: string]: any; }>;
  _continue?: boolean;
  allowWeakEvidence?: boolean;
  loosen?: { [key: string]: any; };
  target?: { [key: string]: any; };
  candidatePool?: { [key: string]: any; };
  /**
   * Client-owned data stored with the rule as is (ignored by evaluation).
   */
  meta?: { [key: string]: any; };
}

export function CreateDetectedEventRuleRequestFromJSON(json: any): CreateDetectedEventRuleRequest {
  return CreateDetectedEventRuleRequestFromJSONTyped(json, false);
}

export function CreateDetectedEventRuleRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventRuleRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'enabled': !exists(json, 'enabled') ? undefined : json['enabled'],
    'order': !exists(json, 'order') ? undefined : json['order'],
    'filter': json['filter'],
    'when': !exists(json, 'when') ? undefined : json['when'],
    'then': json['then'],
    '_else': !exists(json, 'else') ? undefined : json['else'],
    '_continue': !exists(json, 'continue') ? undefined : json['continue'],
    'allowWeakEvidence': !exists(json, 'allowWeakEvidence') ? undefined : json['allowWeakEvidence'],
    'loosen': !exists(json, 'loosen') ? undefined : json['loosen'],
    'target': !exists(json, 'target') ? undefined : json['target'],
    'candidatePool': !exists(json, 'candidatePool') ? undefined : json['candidatePool'],
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function CreateDetectedEventRuleRequestToJSON(value?: CreateDetectedEventRuleRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'enabled': value.enabled,
    'order': value.order,
    'filter': value.filter,
    'when': value.when,
    'then': value.then,
    'else': value._else,
    'continue': value._continue,
    'allowWeakEvidence': value.allowWeakEvidence,
    'loosen': value.loosen,
    'target': value.target,
    'candidatePool': value.candidatePool,
    'meta': value.meta,
  };
}

