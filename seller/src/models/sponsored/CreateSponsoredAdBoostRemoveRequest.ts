import { exists, mapValues } from '../../runtime.ts';
export interface CreateSponsoredAdBoostRemoveRequest {
  platformListingIds: Array<string>;
}

export function CreateSponsoredAdBoostRemoveRequestFromJSON(json: any): CreateSponsoredAdBoostRemoveRequest {
  return CreateSponsoredAdBoostRemoveRequestFromJSONTyped(json, false);
}

export function CreateSponsoredAdBoostRemoveRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSponsoredAdBoostRemoveRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platformListingIds': json['platformListingIds'],
  };
}

export function CreateSponsoredAdBoostRemoveRequestToJSON(value?: CreateSponsoredAdBoostRemoveRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platformListingIds': value.platformListingIds,
  };
}

