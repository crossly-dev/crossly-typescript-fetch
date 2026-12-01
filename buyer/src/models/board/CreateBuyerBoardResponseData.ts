import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerBoardResponseData {
  id: string;
  shareToken: string;
}

export function CreateBuyerBoardResponseDataFromJSON(json: any): CreateBuyerBoardResponseData {
  return CreateBuyerBoardResponseDataFromJSONTyped(json, false);
}

export function CreateBuyerBoardResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerBoardResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'shareToken': json['shareToken'],
  };
}

export function CreateBuyerBoardResponseDataToJSON(value?: CreateBuyerBoardResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'shareToken': value.shareToken,
  };
}

