import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerRentalExtensionResponseData {
  extensionId: string;
  status: string;
  cents: number;
  freeDays: number;
  clientSecret?: any | null;
  note?: string;
}

export function CreateBuyerRentalExtensionResponseDataFromJSON(json: any): CreateBuyerRentalExtensionResponseData {
  return CreateBuyerRentalExtensionResponseDataFromJSONTyped(json, false);
}

export function CreateBuyerRentalExtensionResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerRentalExtensionResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'extensionId': json['extensionId'],
    'status': json['status'],
    'cents': json['cents'],
    'freeDays': json['freeDays'],
    'clientSecret': !exists(json, 'clientSecret') ? undefined : json['clientSecret'],
    'note': !exists(json, 'note') ? undefined : json['note'],
  };
}

export function CreateBuyerRentalExtensionResponseDataToJSON(value?: CreateBuyerRentalExtensionResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'extensionId': value.extensionId,
    'status': value.status,
    'cents': value.cents,
    'freeDays': value.freeDays,
    'clientSecret': value.clientSecret,
    'note': value.note,
  };
}

