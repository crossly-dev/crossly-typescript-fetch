import { exists, mapValues } from '../../runtime.ts';
export interface UpdateSponsoredAdBoostRequest {
  platformListingIds: Array<string>;
  upliftBps: number;
}

export function UpdateSponsoredAdBoostRequestFromJSON(json: any): UpdateSponsoredAdBoostRequest {
  return UpdateSponsoredAdBoostRequestFromJSONTyped(json, false);
}

export function UpdateSponsoredAdBoostRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSponsoredAdBoostRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platformListingIds': json['platformListingIds'],
    'upliftBps': json['upliftBps'],
  };
}

export function UpdateSponsoredAdBoostRequestToJSON(value?: UpdateSponsoredAdBoostRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platformListingIds': value.platformListingIds,
    'upliftBps': value.upliftBps,
  };
}

