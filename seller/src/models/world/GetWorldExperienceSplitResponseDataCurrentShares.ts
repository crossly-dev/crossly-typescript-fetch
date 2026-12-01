import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldExperienceSplitResponseDataCurrentShares {
  userId: string;
  handle?: string | null;
  displayName?: string | null;
  bps: number;
}

export function GetWorldExperienceSplitResponseDataCurrentSharesFromJSON(json: any): GetWorldExperienceSplitResponseDataCurrentShares {
  return GetWorldExperienceSplitResponseDataCurrentSharesFromJSONTyped(json, false);
}

export function GetWorldExperienceSplitResponseDataCurrentSharesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceSplitResponseDataCurrentShares {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'userId': json['userId'],
    'handle': !exists(json, 'handle') ? undefined : json['handle'],
    'displayName': !exists(json, 'displayName') ? undefined : json['displayName'],
    'bps': json['bps'],
  };
}

export function GetWorldExperienceSplitResponseDataCurrentSharesToJSON(value?: GetWorldExperienceSplitResponseDataCurrentShares | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'userId': value.userId,
    'handle': value.handle,
    'displayName': value.displayName,
    'bps': value.bps,
  };
}

