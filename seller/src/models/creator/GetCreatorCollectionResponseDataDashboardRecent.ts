import { exists, mapValues } from '../../runtime.ts';
export interface GetCreatorCollectionResponseDataDashboardRecent {
  tokenId?: string | null;
  priceWei?: string | null;
  marketplace: string;
  at: string;
  txHash?: string | null;
}

export function GetCreatorCollectionResponseDataDashboardRecentFromJSON(json: any): GetCreatorCollectionResponseDataDashboardRecent {
  return GetCreatorCollectionResponseDataDashboardRecentFromJSONTyped(json, false);
}

export function GetCreatorCollectionResponseDataDashboardRecentFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCollectionResponseDataDashboardRecent {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tokenId': !exists(json, 'tokenId') ? undefined : json['tokenId'],
    'priceWei': !exists(json, 'priceWei') ? undefined : json['priceWei'],
    'marketplace': json['marketplace'],
    'at': json['at'],
    'txHash': !exists(json, 'txHash') ? undefined : json['txHash'],
  };
}

export function GetCreatorCollectionResponseDataDashboardRecentToJSON(value?: GetCreatorCollectionResponseDataDashboardRecent | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'tokenId': value.tokenId,
    'priceWei': value.priceWei,
    'marketplace': value.marketplace,
    'at': value.at,
    'txHash': value.txHash,
  };
}

