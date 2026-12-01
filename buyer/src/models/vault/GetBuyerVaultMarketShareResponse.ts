import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerVaultMarketShareResponseAutoInvest,
  GetBuyerVaultMarketShareResponseAutoInvestFromJSON,
  GetBuyerVaultMarketShareResponseAutoInvestFromJSONTyped,
  GetBuyerVaultMarketShareResponseAutoInvestToJSON,
} from './GetBuyerVaultMarketShareResponseAutoInvest.ts';
import {
  GetBuyerVaultMarketShareResponseDistributions,
  GetBuyerVaultMarketShareResponseDistributionsFromJSON,
  GetBuyerVaultMarketShareResponseDistributionsFromJSONTyped,
  GetBuyerVaultMarketShareResponseDistributionsToJSON,
} from './GetBuyerVaultMarketShareResponseDistributions.ts';
import {
  GetBuyerVaultMarketShareResponseHoldings,
  GetBuyerVaultMarketShareResponseHoldingsFromJSON,
  GetBuyerVaultMarketShareResponseHoldingsFromJSONTyped,
  GetBuyerVaultMarketShareResponseHoldingsToJSON,
} from './GetBuyerVaultMarketShareResponseHoldings.ts';
import {
  GetBuyerVaultMarketShareResponseSubscriptions,
  GetBuyerVaultMarketShareResponseSubscriptionsFromJSON,
  GetBuyerVaultMarketShareResponseSubscriptionsFromJSONTyped,
  GetBuyerVaultMarketShareResponseSubscriptionsToJSON,
} from './GetBuyerVaultMarketShareResponseSubscriptions.ts';
import {
  GetBuyerVaultMarketShareResponseTotals,
  GetBuyerVaultMarketShareResponseTotalsFromJSON,
  GetBuyerVaultMarketShareResponseTotalsFromJSONTyped,
  GetBuyerVaultMarketShareResponseTotalsToJSON,
} from './GetBuyerVaultMarketShareResponseTotals.ts';
import {
  GetBuyerVaultMarketShareResponseVenue,
  GetBuyerVaultMarketShareResponseVenueFromJSON,
  GetBuyerVaultMarketShareResponseVenueFromJSONTyped,
  GetBuyerVaultMarketShareResponseVenueToJSON,
} from './GetBuyerVaultMarketShareResponseVenue.ts';
import {
  ListBuyerVaultMarketShareGiftsItem,
  ListBuyerVaultMarketShareGiftsItemFromJSON,
  ListBuyerVaultMarketShareGiftsItemFromJSONTyped,
  ListBuyerVaultMarketShareGiftsItemToJSON,
} from './ListBuyerVaultMarketShareGiftsItem.ts';

export interface GetBuyerVaultMarketShareResponse {
  holdings: Array<GetBuyerVaultMarketShareResponseHoldings>;
  totals: GetBuyerVaultMarketShareResponseTotals;
  subscriptions: Array<GetBuyerVaultMarketShareResponseSubscriptions>;
  distributions: Array<GetBuyerVaultMarketShareResponseDistributions>;
  gifts: Array<ListBuyerVaultMarketShareGiftsItem>;
  autoInvest: Array<GetBuyerVaultMarketShareResponseAutoInvest>;
  venue: GetBuyerVaultMarketShareResponseVenue;
  note: string;
}

export function GetBuyerVaultMarketShareResponseFromJSON(json: any): GetBuyerVaultMarketShareResponse {
  return GetBuyerVaultMarketShareResponseFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketShareResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'holdings': ((json['holdings'] as Array<any>).map(GetBuyerVaultMarketShareResponseHoldingsFromJSON)),
    'totals': GetBuyerVaultMarketShareResponseTotalsFromJSON(json['totals']),
    'subscriptions': ((json['subscriptions'] as Array<any>).map(GetBuyerVaultMarketShareResponseSubscriptionsFromJSON)),
    'distributions': ((json['distributions'] as Array<any>).map(GetBuyerVaultMarketShareResponseDistributionsFromJSON)),
    'gifts': ((json['gifts'] as Array<any>).map(ListBuyerVaultMarketShareGiftsItemFromJSON)),
    'autoInvest': ((json['autoInvest'] as Array<any>).map(GetBuyerVaultMarketShareResponseAutoInvestFromJSON)),
    'venue': GetBuyerVaultMarketShareResponseVenueFromJSON(json['venue']),
    'note': json['note'],
  };
}

export function GetBuyerVaultMarketShareResponseToJSON(value?: GetBuyerVaultMarketShareResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'holdings': ((value.holdings as Array<any>).map(GetBuyerVaultMarketShareResponseHoldingsToJSON)),
    'totals': GetBuyerVaultMarketShareResponseTotalsToJSON(value.totals),
    'subscriptions': ((value.subscriptions as Array<any>).map(GetBuyerVaultMarketShareResponseSubscriptionsToJSON)),
    'distributions': ((value.distributions as Array<any>).map(GetBuyerVaultMarketShareResponseDistributionsToJSON)),
    'gifts': ((value.gifts as Array<any>).map(ListBuyerVaultMarketShareGiftsItemToJSON)),
    'autoInvest': ((value.autoInvest as Array<any>).map(GetBuyerVaultMarketShareResponseAutoInvestToJSON)),
    'venue': GetBuyerVaultMarketShareResponseVenueToJSON(value.venue),
    'note': value.note,
  };
}

