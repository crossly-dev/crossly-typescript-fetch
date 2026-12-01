import { exists, mapValues } from '../../runtime.ts';
export interface GetWeb3TokenResponseTraits {
  traitType: string;
  value: string;
}

export function GetWeb3TokenResponseTraitsFromJSON(json: any): GetWeb3TokenResponseTraits {
  return GetWeb3TokenResponseTraitsFromJSONTyped(json, false);
}

export function GetWeb3TokenResponseTraitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3TokenResponseTraits {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'traitType': json['trait_type'],
    'value': json['value'],
  };
}

export function GetWeb3TokenResponseTraitsToJSON(value?: GetWeb3TokenResponseTraits | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'trait_type': value.traitType,
    'value': value.value,
  };
}

