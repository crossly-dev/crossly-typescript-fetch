import { GetVaultMarketShareMeResponseAutoInvest, GetVaultMarketShareMeResponseAutoInvestFromJSON, GetVaultMarketShareMeResponseAutoInvestToJSON } from './GetVaultMarketShareMeResponseAutoInvest.ts';
import { GetVaultMarketShareMeResponseDistributions, GetVaultMarketShareMeResponseDistributionsFromJSON, GetVaultMarketShareMeResponseDistributionsToJSON } from './GetVaultMarketShareMeResponseDistributions.ts';
import { GetVaultMarketShareMeResponseHoldings, GetVaultMarketShareMeResponseHoldingsFromJSON, GetVaultMarketShareMeResponseHoldingsToJSON } from './GetVaultMarketShareMeResponseHoldings.ts';
import { GetVaultMarketShareMeResponseTotals, GetVaultMarketShareMeResponseTotalsFromJSON, GetVaultMarketShareMeResponseTotalsToJSON } from './GetVaultMarketShareMeResponseTotals.ts';
import { GetVaultMarketShareMeResponseVenue, GetVaultMarketShareMeResponseVenueFromJSON, GetVaultMarketShareMeResponseVenueToJSON } from './GetVaultMarketShareMeResponseVenue.ts';
import { ListVaultMarketShareGiftsItem, ListVaultMarketShareGiftsItemFromJSON, ListVaultMarketShareGiftsItemToJSON } from './ListVaultMarketShareGiftsItem.ts';
import { ListVaultMarketShareSubscriptionsItem, ListVaultMarketShareSubscriptionsItemFromJSON, ListVaultMarketShareSubscriptionsItemToJSON } from './ListVaultMarketShareSubscriptionsItem.ts';
export interface GetVaultMarketShareMeResponse {
	holdings: Array<GetVaultMarketShareMeResponseHoldings>;
	totals: GetVaultMarketShareMeResponseTotals;
	subscriptions: Array<ListVaultMarketShareSubscriptionsItem>;
	distributions: Array<GetVaultMarketShareMeResponseDistributions>;
	gifts: Array<ListVaultMarketShareGiftsItem>;
	autoInvest: Array<GetVaultMarketShareMeResponseAutoInvest>;
	venue: GetVaultMarketShareMeResponseVenue;
	note: string;
}
export function GetVaultMarketShareMeResponseFromJSON(json: any): GetVaultMarketShareMeResponse {
	return GetVaultMarketShareMeResponseFromJSONTyped(json, false);
}
export function GetVaultMarketShareMeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareMeResponse {
	if (json == null) return json;
	return {
		'holdings': ((json['holdings'] as Array<any>).map(GetVaultMarketShareMeResponseHoldingsFromJSON)),
		'totals': GetVaultMarketShareMeResponseTotalsFromJSON(json['totals']),
		'subscriptions': ((json['subscriptions'] as Array<any>).map(ListVaultMarketShareSubscriptionsItemFromJSON)),
		'distributions': ((json['distributions'] as Array<any>).map(GetVaultMarketShareMeResponseDistributionsFromJSON)),
		'gifts': ((json['gifts'] as Array<any>).map(ListVaultMarketShareGiftsItemFromJSON)),
		'autoInvest': ((json['autoInvest'] as Array<any>).map(GetVaultMarketShareMeResponseAutoInvestFromJSON)),
		'venue': GetVaultMarketShareMeResponseVenueFromJSON(json['venue']),
		'note': json['note'],
	};
}
export function GetVaultMarketShareMeResponseToJSON(value?: GetVaultMarketShareMeResponse | null): any {
	if (value == null) return value;
	return {
		'holdings': ((value.holdings as Array<any>).map(GetVaultMarketShareMeResponseHoldingsToJSON)),
		'totals': GetVaultMarketShareMeResponseTotalsToJSON(value.totals),
		'subscriptions': ((value.subscriptions as Array<any>).map(ListVaultMarketShareSubscriptionsItemToJSON)),
		'distributions': ((value.distributions as Array<any>).map(GetVaultMarketShareMeResponseDistributionsToJSON)),
		'gifts': ((value.gifts as Array<any>).map(ListVaultMarketShareGiftsItemToJSON)),
		'autoInvest': ((value.autoInvest as Array<any>).map(GetVaultMarketShareMeResponseAutoInvestToJSON)),
		'venue': GetVaultMarketShareMeResponseVenueToJSON(value.venue),
		'note': value.note,
	};
}
