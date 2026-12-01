import { exists, mapValues } from '../../runtime.ts';
export interface CreateCbxSpendReverseResponseData {
  reversed: boolean;
}

export function CreateCbxSpendReverseResponseDataFromJSON(json: any): CreateCbxSpendReverseResponseData {
  return CreateCbxSpendReverseResponseDataFromJSONTyped(json, false);
}

export function CreateCbxSpendReverseResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxSpendReverseResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'reversed': json['reversed'],
  };
}

export function CreateCbxSpendReverseResponseDataToJSON(value?: CreateCbxSpendReverseResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'reversed': value.reversed,
  };
}

