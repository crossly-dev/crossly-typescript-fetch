import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerPackOpenResponseData {
  openingId: string;
  status: string;
}

export function CreateBuyerPackOpenResponseDataFromJSON(json: any): CreateBuyerPackOpenResponseData {
  return CreateBuyerPackOpenResponseDataFromJSONTyped(json, false);
}

export function CreateBuyerPackOpenResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerPackOpenResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'openingId': json['openingId'],
    'status': json['status'],
  };
}

export function CreateBuyerPackOpenResponseDataToJSON(value?: CreateBuyerPackOpenResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'openingId': value.openingId,
    'status': value.status,
  };
}

