import { exists, mapValues } from '../../runtime.ts';
export interface ListActionLogItemDetailInitiatedBy {
  kind: ListActionLogItemDetailInitiatedByKindEnum;
  /**
   * person: user id; rule: automation rule id; sale: sale id; bulk: bulk job id; app: OAuth app id.
   */
  id?: string | null;
  /**
   * Display name: the person's name, the rule's name ("Weekly drop"), the app's name.
   */
  name?: string | null;
}

export enum ListActionLogItemDetailInitiatedByKindEnum {
  App = 'app',
  Person = 'person',
  Rule = 'rule',
  Sale = 'sale',
  Bulk = 'bulk',
  Schedule = 'schedule',
  System = 'system'
}

export function ListActionLogItemDetailInitiatedByFromJSON(json: any): ListActionLogItemDetailInitiatedBy {
  return ListActionLogItemDetailInitiatedByFromJSONTyped(json, false);
}

export function ListActionLogItemDetailInitiatedByFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListActionLogItemDetailInitiatedBy {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'id': !exists(json, 'id') ? undefined : json['id'],
    'name': !exists(json, 'name') ? undefined : json['name'],
  };
}

export function ListActionLogItemDetailInitiatedByToJSON(value?: ListActionLogItemDetailInitiatedBy | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'id': value.id,
    'name': value.name,
  };
}

