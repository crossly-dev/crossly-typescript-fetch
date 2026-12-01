import { exists, mapValues } from '../../runtime.ts';
export interface ListDetectedEventSituationsItemChoicesBody {
  then: Array<any>;
  filter: { [key: string]: any; };
  _continue?: boolean | null;
  _else?: Array<any> | null;
  /**
   * Guard 1 grant: destructive actions may run on a similarity match / fuzzy correlation / bare email.
   */
  allowWeakEvidence?: boolean | null;
  /**
   * Guard 2/3 loosening: act on backfill events; act on a stale catch-up as written.
   */
  loosen?: { [key: string]: any; } | null;
  candidatePool?: { [key: string]: any; } | null;
  enabled?: boolean | null;
}

export function ListDetectedEventSituationsItemChoicesBodyFromJSON(json: any): ListDetectedEventSituationsItemChoicesBody {
  return ListDetectedEventSituationsItemChoicesBodyFromJSONTyped(json, false);
}

export function ListDetectedEventSituationsItemChoicesBodyFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDetectedEventSituationsItemChoicesBody {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'then': json['then'],
    'filter': json['filter'],
    '_continue': !exists(json, 'continue') ? undefined : json['continue'],
    '_else': !exists(json, 'else') ? undefined : json['else'],
    'allowWeakEvidence': !exists(json, 'allowWeakEvidence') ? undefined : json['allowWeakEvidence'],
    'loosen': !exists(json, 'loosen') ? undefined : json['loosen'],
    'candidatePool': !exists(json, 'candidatePool') ? undefined : json['candidatePool'],
    'enabled': !exists(json, 'enabled') ? undefined : json['enabled'],
  };
}

export function ListDetectedEventSituationsItemChoicesBodyToJSON(value?: ListDetectedEventSituationsItemChoicesBody | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'then': value.then,
    'filter': value.filter,
    'continue': value._continue,
    'else': value._else,
    'allowWeakEvidence': value.allowWeakEvidence,
    'loosen': value.loosen,
    'candidatePool': value.candidatePool,
    'enabled': value.enabled,
  };
}

