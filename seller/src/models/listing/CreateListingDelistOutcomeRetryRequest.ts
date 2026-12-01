import { exists, mapValues } from '../../runtime.ts';
export interface CreateListingDelistOutcomeRetryRequest {
  platform: string;
  accountSlot?: number;
}

export function CreateListingDelistOutcomeRetryRequestFromJSON(json: any): CreateListingDelistOutcomeRetryRequest {
  return CreateListingDelistOutcomeRetryRequestFromJSONTyped(json, false);
}

export function CreateListingDelistOutcomeRetryRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingDelistOutcomeRetryRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'platform': json['platform'],
    'accountSlot': !exists(json, 'accountSlot') ? undefined : json['accountSlot'],
  };
}

export function CreateListingDelistOutcomeRetryRequestToJSON(value?: CreateListingDelistOutcomeRetryRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'platform': value.platform,
    'accountSlot': value.accountSlot,
  };
}

