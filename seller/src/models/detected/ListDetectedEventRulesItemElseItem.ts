import { exists, mapValues } from '../../runtime.ts';
export interface ListDetectedEventRulesItemElseItem {
  type: string;
  params?: any | null;
}

export function ListDetectedEventRulesItemElseItemFromJSON(json: any): ListDetectedEventRulesItemElseItem {
  return ListDetectedEventRulesItemElseItemFromJSONTyped(json, false);
}

export function ListDetectedEventRulesItemElseItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListDetectedEventRulesItemElseItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'type': json['type'],
    'params': !exists(json, 'params') ? undefined : json['params'],
  };
}

export function ListDetectedEventRulesItemElseItemToJSON(value?: ListDetectedEventRulesItemElseItem | null): any {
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

