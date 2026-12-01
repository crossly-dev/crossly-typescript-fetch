import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerRentalResponseDataExtension {
  allowed: boolean;
  perDayCents: number;
  autoApprove: boolean;
  nextBookingStart: string;
}

export function GetBuyerRentalResponseDataExtensionFromJSON(json: any): GetBuyerRentalResponseDataExtension {
  return GetBuyerRentalResponseDataExtensionFromJSONTyped(json, false);
}

export function GetBuyerRentalResponseDataExtensionFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerRentalResponseDataExtension {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'allowed': json['allowed'],
    'perDayCents': json['perDayCents'],
    'autoApprove': json['autoApprove'],
    'nextBookingStart': json['nextBookingStart'],
  };
}

export function GetBuyerRentalResponseDataExtensionToJSON(value?: GetBuyerRentalResponseDataExtension | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'allowed': value.allowed,
    'perDayCents': value.perDayCents,
    'autoApprove': value.autoApprove,
    'nextBookingStart': value.nextBookingStart,
  };
}

