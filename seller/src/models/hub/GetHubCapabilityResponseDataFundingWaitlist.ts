import { exists, mapValues } from '../../runtime.ts';
/**
 * The seller asked to be told when Funding opens (funding_waitlist), or null.
 */
export interface GetHubCapabilityResponseDataFundingWaitlist {
  joinedAt: string;
  requestedAmountCents?: number | null;
}

export function GetHubCapabilityResponseDataFundingWaitlistFromJSON(json: any): GetHubCapabilityResponseDataFundingWaitlist {
  return GetHubCapabilityResponseDataFundingWaitlistFromJSONTyped(json, false);
}

export function GetHubCapabilityResponseDataFundingWaitlistFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetHubCapabilityResponseDataFundingWaitlist {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'joinedAt': json['joinedAt'],
    'requestedAmountCents': !exists(json, 'requestedAmountCents') ? undefined : json['requestedAmountCents'],
  };
}

export function GetHubCapabilityResponseDataFundingWaitlistToJSON(value?: GetHubCapabilityResponseDataFundingWaitlist | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'joinedAt': value.joinedAt,
    'requestedAmountCents': value.requestedAmountCents,
  };
}

