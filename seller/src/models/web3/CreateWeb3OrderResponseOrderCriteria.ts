import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3OrderResponseOrderCriteria {
  traitType: string;
  value: string;
  tokenIds: Array<string>;
}

export function CreateWeb3OrderResponseOrderCriteriaFromJSON(json: any): CreateWeb3OrderResponseOrderCriteria {
  return CreateWeb3OrderResponseOrderCriteriaFromJSONTyped(json, false);
}

export function CreateWeb3OrderResponseOrderCriteriaFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3OrderResponseOrderCriteria {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'traitType': json['traitType'],
    'value': json['value'],
    'tokenIds': json['tokenIds'],
  };
}

export function CreateWeb3OrderResponseOrderCriteriaToJSON(value?: CreateWeb3OrderResponseOrderCriteria | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'traitType': value.traitType,
    'value': value.value,
    'tokenIds': value.tokenIds,
  };
}

