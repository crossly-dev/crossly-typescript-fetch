import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerRentalResponseDataExtensions {
  id: string;
  days: number;
  cents: number;
  freeDays: number;
  status: string;
  createdAt: string;
  decidedAt?: string | null;
}

export function GetBuyerRentalResponseDataExtensionsFromJSON(json: any): GetBuyerRentalResponseDataExtensions {
  return GetBuyerRentalResponseDataExtensionsFromJSONTyped(json, false);
}

export function GetBuyerRentalResponseDataExtensionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerRentalResponseDataExtensions {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'days': json['days'],
    'cents': json['cents'],
    'freeDays': json['freeDays'],
    'status': json['status'],
    'createdAt': json['createdAt'],
    'decidedAt': !exists(json, 'decidedAt') ? undefined : json['decidedAt'],
  };
}

export function GetBuyerRentalResponseDataExtensionsToJSON(value?: GetBuyerRentalResponseDataExtensions | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'days': value.days,
    'cents': value.cents,
    'freeDays': value.freeDays,
    'status': value.status,
    'createdAt': value.createdAt,
    'decidedAt': value.decidedAt,
  };
}

