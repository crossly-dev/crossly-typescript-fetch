import { exists, mapValues } from '../../runtime.ts';
export interface GetWeb3CollectionTraitResponseTraits {
  type: string;
  values: Array<{ [key: string]: any; }>;
}

export function GetWeb3CollectionTraitResponseTraitsFromJSON(json: any): GetWeb3CollectionTraitResponseTraits {
  return GetWeb3CollectionTraitResponseTraitsFromJSONTyped(json, false);
}

export function GetWeb3CollectionTraitResponseTraitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3CollectionTraitResponseTraits {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'type': json['type'],
    'values': json['values'],
  };
}

export function GetWeb3CollectionTraitResponseTraitsToJSON(value?: GetWeb3CollectionTraitResponseTraits | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'type': value.type,
    'values': value.values,
  };
}

