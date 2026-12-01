import { exists, mapValues } from '../../runtime.ts';
export interface CreateDetectedEventRulePlaceResponseDataItems {
  id: string;
  name: string;
  enabled: boolean;
  order: number;
  filter: { [key: string]: any; };
  then: Array<any>;
  _else?: Array<any> | null;
  _continue?: boolean | null;
  /**
   * Guard 1 grant: destructive actions may run on a similarity match / fuzzy correlation / bare email.
   */
  allowWeakEvidence?: boolean | null;
  /**
   * Guard 2/3 loosening: act on backfill events; act on a stale catch-up as written.
   */
  loosen?: { [key: string]: any; } | null;
  candidatePool?: { [key: string]: any; } | null;
  source?: CreateDetectedEventRulePlaceResponseDataItemsSourceEnum;
  /**
   * Default rules: the default this rule restores on "reset".
   */
  defaultKey?: string | null;
  /**
   * Client-owned passthrough (the grid's `meta.grid` split state); stored with the rule, ignored by the resolver.
   */
  meta?: { [key: string]: any; } | null;
}

export enum CreateDetectedEventRulePlaceResponseDataItemsSourceEnum {
  Default = 'default',
  Legacy = 'legacy',
  Seller = 'seller'
}

export function CreateDetectedEventRulePlaceResponseDataItemsFromJSON(json: any): CreateDetectedEventRulePlaceResponseDataItems {
  return CreateDetectedEventRulePlaceResponseDataItemsFromJSONTyped(json, false);
}

export function CreateDetectedEventRulePlaceResponseDataItemsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDetectedEventRulePlaceResponseDataItems {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'enabled': json['enabled'],
    'order': json['order'],
    'filter': json['filter'],
    'then': json['then'],
    '_else': !exists(json, 'else') ? undefined : json['else'],
    '_continue': !exists(json, 'continue') ? undefined : json['continue'],
    'allowWeakEvidence': !exists(json, 'allowWeakEvidence') ? undefined : json['allowWeakEvidence'],
    'loosen': !exists(json, 'loosen') ? undefined : json['loosen'],
    'candidatePool': !exists(json, 'candidatePool') ? undefined : json['candidatePool'],
    'source': !exists(json, 'source') ? undefined : json['source'],
    'defaultKey': !exists(json, 'defaultKey') ? undefined : json['defaultKey'],
    'meta': !exists(json, 'meta') ? undefined : json['meta'],
  };
}

export function CreateDetectedEventRulePlaceResponseDataItemsToJSON(value?: CreateDetectedEventRulePlaceResponseDataItems | null): any {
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
    'filter': value.filter,
    'then': value.then,
    'else': value._else,
    'continue': value._continue,
    'allowWeakEvidence': value.allowWeakEvidence,
    'loosen': value.loosen,
    'candidatePool': value.candidatePool,
    'source': value.source,
    'defaultKey': value.defaultKey,
    'meta': value.meta,
  };
}

