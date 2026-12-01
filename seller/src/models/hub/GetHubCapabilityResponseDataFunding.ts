import { exists, mapValues } from '../../runtime.ts';
import {
  GetHubCapabilityResponseDataFundingWaitlist,
  GetHubCapabilityResponseDataFundingWaitlistFromJSON,
  GetHubCapabilityResponseDataFundingWaitlistFromJSONTyped,
  GetHubCapabilityResponseDataFundingWaitlistToJSON,
} from './GetHubCapabilityResponseDataFundingWaitlist.ts';

export interface GetHubCapabilityResponseDataFunding {
  /**
   * The pool can lend now.
   */
  live: boolean;
  /**
   * The seller has a credit line (any status).
   */
  hasLine: boolean;
  /**
   * The pool's sentence while it cannot lend; null when live.
   */
  message?: string | null;
  waitlist?: GetHubCapabilityResponseDataFundingWaitlist | null;
}

export function GetHubCapabilityResponseDataFundingFromJSON(json: any): GetHubCapabilityResponseDataFunding {
  return GetHubCapabilityResponseDataFundingFromJSONTyped(json, false);
}

export function GetHubCapabilityResponseDataFundingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetHubCapabilityResponseDataFunding {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'live': json['live'],
    'hasLine': json['hasLine'],
    'message': !exists(json, 'message') ? undefined : json['message'],
    'waitlist': !exists(json, 'waitlist') ? undefined : GetHubCapabilityResponseDataFundingWaitlistFromJSON(json['waitlist']),
  };
}

export function GetHubCapabilityResponseDataFundingToJSON(value?: GetHubCapabilityResponseDataFunding | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'live': value.live,
    'hasLine': value.hasLine,
    'message': value.message,
    'waitlist': GetHubCapabilityResponseDataFundingWaitlistToJSON(value.waitlist),
  };
}

