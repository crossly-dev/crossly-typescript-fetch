import { exists, mapValues } from '../../runtime.ts';
import {
  BackfillStaleCatchUp,
  BackfillStaleCatchUpFromJSON,
  BackfillStaleCatchUpFromJSONTyped,
  BackfillStaleCatchUpToJSON,
} from '../common/BackfillStaleCatchUp.ts';
import {
  CreateDetectedEventRuleReorderResponseDataCandidatePool,
  CreateDetectedEventRuleReorderResponseDataCandidatePoolFromJSON,
  CreateDetectedEventRuleReorderResponseDataCandidatePoolFromJSONTyped,
  CreateDetectedEventRuleReorderResponseDataCandidatePoolToJSON,
} from './CreateDetectedEventRuleReorderResponseDataCandidatePool.ts';
import {
  CreateDetectedEventRuleReorderResponseDataFilter,
  CreateDetectedEventRuleReorderResponseDataFilterFromJSON,
  CreateDetectedEventRuleReorderResponseDataFilterFromJSONTyped,
  CreateDetectedEventRuleReorderResponseDataFilterToJSON,
} from './CreateDetectedEventRuleReorderResponseDataFilter.ts';

export interface CreateDetectedEventRuleReorderResponseData {
  id: string;
  name: string;
  enabled: boolean;
  order: number;
  filter: CreateDetectedEventRuleReorderResponseDataFilter;
  then: Array<any>;
  _else?: Array<any> | null;
  _continue?: boolean | null;
  /**
   * Guard 1 grant: destructive actions may run on a similarity match / fuzzy correlation / bare email.
   */
  allowWeakEvidence?: boolean | null;
  loosen?: BackfillStaleCatchUp | null;
  candidatePool?: CreateDetectedEventRuleReorderResponseDataCandidatePool | null;
  source?: CreateDetectedEventRuleReorderResponseDataSourceEnum;
  /**
   * Default rules: the default this rule restores on "reset".
   */
  defaultKey?: string | null;
  /**
   * Client-owned passthrough (the grid's `meta.grid` split state); stored with the rule, ignored by the resolver.
   */
  meta?: { [key: string]: any; } | null;
}

export enum CreateDetectedEventRuleReorderResponseDataSourceEnum {
  Default = 'default',
  Legacy = 'legacy',
  Seller = 'seller'
}

export function CreateDetectedEventRuleReorderResponseDataFromJSON(json: any): CreateDetectedEventRuleReorderResponseData {
  return CreateDetectedEventRuleReorderResponseDataFromJSONTyped(json, false);
}

export function CreateDetectedEventRuleReorderResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventRuleReorderResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'enabled': json['enabled'],
    'order': json['order'],
    'filter': CreateDetectedEventRuleReorderResponseDataFilterFromJSON(json['filter']),
    'then': json['then'],
    '_else': !exists(json, 'else') ? undefined : json['else'],
    '_continue': !exists(json, 'continue') ? undefined : json['continue'],
    'allowWeakEvidence': !exists(json, 'allowWeakEvidence') ? undefined : json['allowWeakEvidence'],
    'loosen': !exists(json, 'loosen') ? undefined : BackfillStaleCatchUpFromJSON(json['loosen']),
    'candidatePool': !exists(json, 'candidatePool') ? undefined : CreateDetectedEventRuleReorderResponseDataCandidatePoolFromJSON(json['candidatePool']),
    'source': !exists(json, 'source') ? undefined : json['source'],
    'defaultKey': !exists(json, 'defaultKey') ? undefined : json['defaultKey'],
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function CreateDetectedEventRuleReorderResponseDataToJSON(value?: CreateDetectedEventRuleReorderResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'enabled': value.enabled,
    'order': value.order,
    'filter': CreateDetectedEventRuleReorderResponseDataFilterToJSON(value.filter),
    'then': value.then,
    'else': value._else,
    'continue': value._continue,
    'allowWeakEvidence': value.allowWeakEvidence,
    'loosen': BackfillStaleCatchUpToJSON(value.loosen),
    'candidatePool': CreateDetectedEventRuleReorderResponseDataCandidatePoolToJSON(value.candidatePool),
    'source': value.source,
    'defaultKey': value.defaultKey,
    'meta': value.meta,
  };
}

