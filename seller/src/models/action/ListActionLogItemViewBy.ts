import { exists, mapValues } from '../../runtime.ts';
/**
 * "You", "Sam (team member)", "Rule “Weekly drop”", "Crossly, automatically".
 */
export interface ListActionLogItemViewBy {
  label: string;
  kind: ListActionLogItemViewByKindEnum;
}

export enum ListActionLogItemViewByKindEnum {
  App = 'app',
  Unknown = 'unknown',
  Person = 'person',
  Rule = 'rule',
  Sale = 'sale',
  Bulk = 'bulk',
  Schedule = 'schedule',
  System = 'system'
}

export function ListActionLogItemViewByFromJSON(json: any): ListActionLogItemViewBy {
  return ListActionLogItemViewByFromJSONTyped(json, false);
}

export function ListActionLogItemViewByFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListActionLogItemViewBy {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'label': json['label'],
    'kind': json['kind'],
  };
}

export function ListActionLogItemViewByToJSON(value?: ListActionLogItemViewBy | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'label': value.label,
    'kind': value.kind,
  };
}

