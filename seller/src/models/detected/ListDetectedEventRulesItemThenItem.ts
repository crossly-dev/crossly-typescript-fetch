import { exists, mapValues } from '../../runtime.ts';
export interface ListDetectedEventRulesItemThenItem {
  type: string;
  params?: any | null;
}

export function ListDetectedEventRulesItemThenItemFromJSON(json: any): ListDetectedEventRulesItemThenItem {
  return ListDetectedEventRulesItemThenItemFromJSONTyped(json, false);
}

export function ListDetectedEventRulesItemThenItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDetectedEventRulesItemThenItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'type': json['type'],
    'params': !exists(json, 'params') ? undefined : json['params'],
  };
}

export function ListDetectedEventRulesItemThenItemToJSON(value?: ListDetectedEventRulesItemThenItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'type': value.type,
    'params': value.params,
  };
}

