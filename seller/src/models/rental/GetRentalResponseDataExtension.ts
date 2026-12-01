import { exists, mapValues } from '../../runtime.ts';
export interface GetRentalResponseDataExtension {
  allowed: boolean;
  perDayCents: number;
  autoApprove: boolean;
  nextBookingStart: string;
}

export function GetRentalResponseDataExtensionFromJSON(json: any): GetRentalResponseDataExtension {
  return GetRentalResponseDataExtensionFromJSONTyped(json, false);
}

export function GetRentalResponseDataExtensionFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetRentalResponseDataExtension {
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

export function GetRentalResponseDataExtensionToJSON(value?: GetRentalResponseDataExtension | null): any {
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

