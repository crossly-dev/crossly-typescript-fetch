import { exists, mapValues } from '../../runtime.ts';
export interface GetSellerProfileResponseDataResolvedPersonVacation {
  on: boolean;
  message?: string | null;
  until?: string | null;
}

export function GetSellerProfileResponseDataResolvedPersonVacationFromJSON(json: any): GetSellerProfileResponseDataResolvedPersonVacation {
  return GetSellerProfileResponseDataResolvedPersonVacationFromJSONTyped(json, false);
}

export function GetSellerProfileResponseDataResolvedPersonVacationFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSellerProfileResponseDataResolvedPersonVacation {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'on': json['on'],
    'message': !exists(json, 'message') ? undefined : json['message'],
    'until': !exists(json, 'until') ? undefined : json['until'],
  };
}

export function GetSellerProfileResponseDataResolvedPersonVacationToJSON(value?: GetSellerProfileResponseDataResolvedPersonVacation | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'on': value.on,
    'message': value.message,
    'until': value.until,
  };
}

