import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerOrderTipResponseData {
  status: string;
}

export function CreateBuyerOrderTipResponseDataFromJSON(json: any): CreateBuyerOrderTipResponseData {
  return CreateBuyerOrderTipResponseDataFromJSONTyped(json, false);
}

export function CreateBuyerOrderTipResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerOrderTipResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
  };
}

export function CreateBuyerOrderTipResponseDataToJSON(value?: CreateBuyerOrderTipResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'status': value.status,
  };
}

