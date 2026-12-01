import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxCreditFreezeResponseData {
  frozen: boolean;
}

export function CreateCbxCreditFreezeResponseDataFromJSON(json: any): CreateCbxCreditFreezeResponseData {
  return CreateCbxCreditFreezeResponseDataFromJSONTyped(json, false);
}

export function CreateCbxCreditFreezeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxCreditFreezeResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'frozen': json['frozen'],
  };
}

export function CreateCbxCreditFreezeResponseDataToJSON(value?: CreateCbxCreditFreezeResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'frozen': value.frozen,
  };
}

