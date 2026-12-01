import { exists, mapValues } from '../../runtime.ts';
export interface SearchInventoryUnitsItemIdentifiers {
  namespace: string;
  value: string;
  source: string;
  recordedAt: string;
  strength: SearchInventoryUnitsItemIdentifiersStrengthEnum;
}

export enum SearchInventoryUnitsItemIdentifiersStrengthEnum {
  Strong = 'strong',
  Good = 'good',
  Weak = 'weak'
}

export function SearchInventoryUnitsItemIdentifiersFromJSON(json: any): SearchInventoryUnitsItemIdentifiers {
  return SearchInventoryUnitsItemIdentifiersFromJSONTyped(json, false);
}

export function SearchInventoryUnitsItemIdentifiersFromJSONTyped(json: any, ignoreDiscriminator: boolean): SearchInventoryUnitsItemIdentifiers {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'namespace': json['namespace'],
    'value': json['value'],
    'source': json['source'],
    'recordedAt': json['recordedAt'],
    'strength': json['strength'],
  };
}

export function SearchInventoryUnitsItemIdentifiersToJSON(value?: SearchInventoryUnitsItemIdentifiers | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'namespace': value.namespace,
    'value': value.value,
    'source': value.source,
    'recordedAt': value.recordedAt,
    'strength': value.strength,
  };
}

