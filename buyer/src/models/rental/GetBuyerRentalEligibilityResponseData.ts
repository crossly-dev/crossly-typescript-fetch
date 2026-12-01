import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerRentalEligibilityResponseData {
  identityVerified: boolean;
  verifiedName?: string | null;
  ok: boolean;
  reason?: string | null;
}

export function GetBuyerRentalEligibilityResponseDataFromJSON(json: any): GetBuyerRentalEligibilityResponseData {
  return GetBuyerRentalEligibilityResponseDataFromJSONTyped(json, false);
}

export function GetBuyerRentalEligibilityResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerRentalEligibilityResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'identityVerified': json['identityVerified'],
    'verifiedName': !exists(json, 'verifiedName') ? undefined : json['verifiedName'],
    'ok': json['ok'],
    'reason': !exists(json, 'reason') ? undefined : json['reason'],
  };
}

export function GetBuyerRentalEligibilityResponseDataToJSON(value?: GetBuyerRentalEligibilityResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'identityVerified': value.identityVerified,
    'verifiedName': value.verifiedName,
    'ok': value.ok,
    'reason': value.reason,
  };
}

