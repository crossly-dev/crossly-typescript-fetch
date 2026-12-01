import { exists, mapValues } from '../../runtime.ts';
export interface CreateWeb3OrderRequestCriteria {
  traitType: string;
  value: string;
  tokenIds: Array<string>;
}

export function CreateWeb3OrderRequestCriteriaFromJSON(json: any): CreateWeb3OrderRequestCriteria {
  return CreateWeb3OrderRequestCriteriaFromJSONTyped(json, false);
}

export function CreateWeb3OrderRequestCriteriaFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3OrderRequestCriteria {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'traitType': json['traitType'],
    'value': json['value'],
    'tokenIds': json['tokenIds'],
  };
}

export function CreateWeb3OrderRequestCriteriaToJSON(value?: CreateWeb3OrderRequestCriteria | null): any {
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

