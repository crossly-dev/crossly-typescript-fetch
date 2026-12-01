import { exists, mapValues } from '../../runtime.ts';
export interface GetHubCapabilityResponseDataStaking {
  /**
   * Staker deposits are open (the pool is live and an operator opened staker shares).
   */
  live: boolean;
  /**
   * The person holds a pool position (shown even while deposits are closed).
   */
  hasPosition: boolean;
  /**
   * Why staking is closed; null when open.
   */
  message?: string | null;
}

export function GetHubCapabilityResponseDataStakingFromJSON(json: any): GetHubCapabilityResponseDataStaking {
  return GetHubCapabilityResponseDataStakingFromJSONTyped(json, false);
}

export function GetHubCapabilityResponseDataStakingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetHubCapabilityResponseDataStaking {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'live': json['live'],
    'hasPosition': json['hasPosition'],
    'message': !exists(json, 'message') ? undefined : json['message'],
  };
}

export function GetHubCapabilityResponseDataStakingToJSON(value?: GetHubCapabilityResponseDataStaking | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'live': value.live,
    'hasPosition': value.hasPosition,
    'message': value.message,
  };
}

