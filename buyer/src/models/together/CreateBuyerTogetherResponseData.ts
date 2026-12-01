import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerTogetherResponseData {
  code: string;
  id: string;
}

export function CreateBuyerTogetherResponseDataFromJSON(json: any): CreateBuyerTogetherResponseData {
  return CreateBuyerTogetherResponseDataFromJSONTyped(json, false);
}

export function CreateBuyerTogetherResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerTogetherResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'code': json['code'],
    'id': json['id'],
  };
}

export function CreateBuyerTogetherResponseDataToJSON(value?: CreateBuyerTogetherResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'code': value.code,
    'id': value.id,
  };
}

