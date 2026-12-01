import { exists, mapValues } from '../../runtime.ts';
import {
  GetCreatorCollectionResponseDataDashboardDaily,
  GetCreatorCollectionResponseDataDashboardDailyFromJSON,
  GetCreatorCollectionResponseDataDashboardDailyFromJSONTyped,
  GetCreatorCollectionResponseDataDashboardDailyToJSON,
} from '../creator/GetCreatorCollectionResponseDataDashboardDaily.ts';
import {
  GetCreatorCollectionResponseDataDashboardMint,
  GetCreatorCollectionResponseDataDashboardMintFromJSON,
  GetCreatorCollectionResponseDataDashboardMintFromJSONTyped,
  GetCreatorCollectionResponseDataDashboardMintToJSON,
} from '../creator/GetCreatorCollectionResponseDataDashboardMint.ts';
import {
  GetCreatorCollectionResponseDataDashboardRecent,
  GetCreatorCollectionResponseDataDashboardRecentFromJSON,
  GetCreatorCollectionResponseDataDashboardRecentFromJSONTyped,
  GetCreatorCollectionResponseDataDashboardRecentToJSON,
} from '../creator/GetCreatorCollectionResponseDataDashboardRecent.ts';
import {
  GetWeb3CreatorResponseHolders,
  GetWeb3CreatorResponseHoldersFromJSON,
  GetWeb3CreatorResponseHoldersFromJSONTyped,
  GetWeb3CreatorResponseHoldersToJSON,
} from './GetWeb3CreatorResponseHolders.ts';
import {
  GetWeb3CreatorResponseSales,
  GetWeb3CreatorResponseSalesFromJSON,
  GetWeb3CreatorResponseSalesFromJSONTyped,
  GetWeb3CreatorResponseSalesToJSON,
} from './GetWeb3CreatorResponseSales.ts';

export interface GetWeb3CreatorResponse {
  chain: string;
  contract: string;
  name?: string | null;
  currency: string;
  royaltyBps?: number | null;
  royaltyEstimateWei: string;
  sales: GetWeb3CreatorResponseSales;
  daily: Array<GetCreatorCollectionResponseDataDashboardDaily>;
  recent: Array<GetCreatorCollectionResponseDataDashboardRecent>;
  holders?: GetWeb3CreatorResponseHolders | null;
  mint?: GetCreatorCollectionResponseDataDashboardMint | null;
}

export function GetWeb3CreatorResponseFromJSON(json: any): GetWeb3CreatorResponse {
  return GetWeb3CreatorResponseFromJSONTyped(json, false);
}

export function GetWeb3CreatorResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3CreatorResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'chain': json['chain'],
    'contract': json['contract'],
    'name': !exists(json, 'name') ? undefined : json['name'],
    'currency': json['currency'],
    'royaltyBps': !exists(json, 'royaltyBps') ? undefined : json['royaltyBps'],
    'royaltyEstimateWei': json['royaltyEstimateWei'],
    'sales': GetWeb3CreatorResponseSalesFromJSON(json['sales']),
    'daily': ((json['daily'] as Array<any>).map(GetCreatorCollectionResponseDataDashboardDailyFromJSON)),
    'recent': ((json['recent'] as Array<any>).map(GetCreatorCollectionResponseDataDashboardRecentFromJSON)),
    'holders': !exists(json, 'holders') ? undefined : GetWeb3CreatorResponseHoldersFromJSON(json['holders']),
    'mint': !exists(json, 'mint') ? undefined : GetCreatorCollectionResponseDataDashboardMintFromJSON(json['mint']),
  };
}

export function GetWeb3CreatorResponseToJSON(value?: GetWeb3CreatorResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'chain': value.chain,
    'contract': value.contract,
    'name': value.name,
    'currency': value.currency,
    'royaltyBps': value.royaltyBps,
    'royaltyEstimateWei': value.royaltyEstimateWei,
    'sales': GetWeb3CreatorResponseSalesToJSON(value.sales),
    'daily': ((value.daily as Array<any>).map(GetCreatorCollectionResponseDataDashboardDailyToJSON)),
    'recent': ((value.recent as Array<any>).map(GetCreatorCollectionResponseDataDashboardRecentToJSON)),
    'holders': GetWeb3CreatorResponseHoldersToJSON(value.holders),
    'mint': GetCreatorCollectionResponseDataDashboardMintToJSON(value.mint),
  };
}

