import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerVaultListResponseData {
  askId: string;
  matched: boolean;
}

export function CreateBuyerVaultListResponseDataFromJSON(json: any): CreateBuyerVaultListResponseData {
  return CreateBuyerVaultListResponseDataFromJSONTyped(json, false);
}

export function CreateBuyerVaultListResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerVaultListResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'askId': json['askId'],
    'matched': json['matched'],
  };
}

export function CreateBuyerVaultListResponseDataToJSON(value?: CreateBuyerVaultListResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'askId': value.askId,
    'matched': value.matched,
  };
}

