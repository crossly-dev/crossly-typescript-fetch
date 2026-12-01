import { exists, mapValues } from '../../runtime.ts';
export interface GetCreatorCollectionResponseDataLaunchStatsRecentMints {
  at: string;
  to: string;
  quantity: number;
  airdrop: boolean;
  tx?: string | null;
}

export function GetCreatorCollectionResponseDataLaunchStatsRecentMintsFromJSON(json: any): GetCreatorCollectionResponseDataLaunchStatsRecentMints {
  return GetCreatorCollectionResponseDataLaunchStatsRecentMintsFromJSONTyped(json, false);
}

export function GetCreatorCollectionResponseDataLaunchStatsRecentMintsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCollectionResponseDataLaunchStatsRecentMints {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'at': json['at'],
    'to': json['to'],
    'quantity': json['quantity'],
    'airdrop': json['airdrop'],
    'tx': !exists(json, 'tx') ? undefined : json['tx'],
  };
}

export function GetCreatorCollectionResponseDataLaunchStatsRecentMintsToJSON(value?: GetCreatorCollectionResponseDataLaunchStatsRecentMints | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'at': value.at,
    'to': value.to,
    'quantity': value.quantity,
    'airdrop': value.airdrop,
    'tx': value.tx,
  };
}

