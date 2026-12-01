import { exists, mapValues } from '../../runtime.ts';
import {
  GetCreatorCollectionResponseDataDashboardDaily,
  GetCreatorCollectionResponseDataDashboardDailyFromJSON,
  GetCreatorCollectionResponseDataDashboardDailyFromJSONTyped,
  GetCreatorCollectionResponseDataDashboardDailyToJSON,
} from './GetCreatorCollectionResponseDataDashboardDaily.ts';
import {
  GetCreatorCollectionResponseDataDashboardHolders,
  GetCreatorCollectionResponseDataDashboardHoldersFromJSON,
  GetCreatorCollectionResponseDataDashboardHoldersFromJSONTyped,
  GetCreatorCollectionResponseDataDashboardHoldersToJSON,
} from './GetCreatorCollectionResponseDataDashboardHolders.ts';
import {
  GetCreatorCollectionResponseDataDashboardMint,
  GetCreatorCollectionResponseDataDashboardMintFromJSON,
  GetCreatorCollectionResponseDataDashboardMintFromJSONTyped,
  GetCreatorCollectionResponseDataDashboardMintToJSON,
} from './GetCreatorCollectionResponseDataDashboardMint.ts';
import {
  GetCreatorCollectionResponseDataDashboardRecent,
  GetCreatorCollectionResponseDataDashboardRecentFromJSON,
  GetCreatorCollectionResponseDataDashboardRecentFromJSONTyped,
  GetCreatorCollectionResponseDataDashboardRecentToJSON,
} from './GetCreatorCollectionResponseDataDashboardRecent.ts';
import {
  GetCreatorCollectionResponseDataDashboardSales,
  GetCreatorCollectionResponseDataDashboardSalesFromJSON,
  GetCreatorCollectionResponseDataDashboardSalesFromJSONTyped,
  GetCreatorCollectionResponseDataDashboardSalesToJSON,
} from './GetCreatorCollectionResponseDataDashboardSales.ts';

export interface GetCreatorCollectionResponseDataDashboard {
  chain: string;
  contract: string;
  name?: string | null;
  currency: string;
  royaltyBps?: number | null;
  royaltyEstimateWei: string;
  sales: GetCreatorCollectionResponseDataDashboardSales;
  daily: Array<GetCreatorCollectionResponseDataDashboardDaily>;
  recent: Array<GetCreatorCollectionResponseDataDashboardRecent>;
  holders?: GetCreatorCollectionResponseDataDashboardHolders | null;
  mint?: GetCreatorCollectionResponseDataDashboardMint | null;
}

export function GetCreatorCollectionResponseDataDashboardFromJSON(json: any): GetCreatorCollectionResponseDataDashboard {
  return GetCreatorCollectionResponseDataDashboardFromJSONTyped(json, false);
}

export function GetCreatorCollectionResponseDataDashboardFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorCollectionResponseDataDashboard {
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
    'sales': GetCreatorCollectionResponseDataDashboardSalesFromJSON(json['sales']),
    'daily': ((json['daily'] as Array<any>).map(GetCreatorCollectionResponseDataDashboardDailyFromJSON)),
    'recent': ((json['recent'] as Array<any>).map(GetCreatorCollectionResponseDataDashboardRecentFromJSON)),
    'holders': !exists(json, 'holders') ? undefined : GetCreatorCollectionResponseDataDashboardHoldersFromJSON(json['holders']),
    'mint': !exists(json, 'mint') ? undefined : GetCreatorCollectionResponseDataDashboardMintFromJSON(json['mint']),
  };
}

export function GetCreatorCollectionResponseDataDashboardToJSON(value?: GetCreatorCollectionResponseDataDashboard | null): any {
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
    'sales': GetCreatorCollectionResponseDataDashboardSalesToJSON(value.sales),
    'daily': ((value.daily as Array<any>).map(GetCreatorCollectionResponseDataDashboardDailyToJSON)),
    'recent': ((value.recent as Array<any>).map(GetCreatorCollectionResponseDataDashboardRecentToJSON)),
    'holders': GetCreatorCollectionResponseDataDashboardHoldersToJSON(value.holders),
    'mint': GetCreatorCollectionResponseDataDashboardMintToJSON(value.mint),
  };
}

