import { exists } from '../../runtime.ts';
import { CreateVaultMarketShareSeryWatchResponse, CreateVaultMarketShareSeryWatchResponseFromJSON, CreateVaultMarketShareSeryWatchResponseToJSON } from './CreateVaultMarketShareSeryWatchResponse.ts';
import { GetVaultMarketShareMeResponseVenue, GetVaultMarketShareMeResponseVenueFromJSON, GetVaultMarketShareMeResponseVenueToJSON } from './GetVaultMarketShareMeResponseVenue.ts';
import { GetVaultMarketShareSeryBookResponse, GetVaultMarketShareSeryBookResponseFromJSON, GetVaultMarketShareSeryBookResponseToJSON } from './GetVaultMarketShareSeryBookResponse.ts';
import { GetVaultMarketShareSeryResponseBuyouts, GetVaultMarketShareSeryResponseBuyoutsFromJSON, GetVaultMarketShareSeryResponseBuyoutsToJSON } from './GetVaultMarketShareSeryResponseBuyouts.ts';
import { GetVaultMarketShareSeryResponseHolders, GetVaultMarketShareSeryResponseHoldersFromJSON, GetVaultMarketShareSeryResponseHoldersToJSON } from './GetVaultMarketShareSeryResponseHolders.ts';
import { GetVaultMarketShareSeryResponseMarket, GetVaultMarketShareSeryResponseMarketFromJSON, GetVaultMarketShareSeryResponseMarketToJSON } from './GetVaultMarketShareSeryResponseMarket.ts';
import { GetVaultMarketShareSeryResponseMy, GetVaultMarketShareSeryResponseMyFromJSON, GetVaultMarketShareSeryResponseMyToJSON } from './GetVaultMarketShareSeryResponseMy.ts';
import { GetVaultMarketShareSeryResponsePerks, GetVaultMarketShareSeryResponsePerksFromJSON, GetVaultMarketShareSeryResponsePerksToJSON } from './GetVaultMarketShareSeryResponsePerks.ts';
import { ListVaultMarketShareSeriesItem, ListVaultMarketShareSeriesItemFromJSON, ListVaultMarketShareSeriesItemToJSON } from './ListVaultMarketShareSeriesItem.ts';
import { ListVaultMarketShareSeryTapeItem, ListVaultMarketShareSeryTapeItemFromJSON, ListVaultMarketShareSeryTapeItemToJSON } from './ListVaultMarketShareSeryTapeItem.ts';
import { ListVaultMarketShareSeryUpdatesItem, ListVaultMarketShareSeryUpdatesItemFromJSON, ListVaultMarketShareSeryUpdatesItemToJSON } from './ListVaultMarketShareSeryUpdatesItem.ts';
export interface GetVaultMarketShareSeryResponse {
	series: ListVaultMarketShareSeriesItem;
	depth: GetVaultMarketShareSeryBookResponse;
	tape: Array<ListVaultMarketShareSeryTapeItem>;
	holders: GetVaultMarketShareSeryResponseHolders;
	buyouts: Array<GetVaultMarketShareSeryResponseBuyouts>;
	my?: GetVaultMarketShareSeryResponseMy | null;
	drop: CreateVaultMarketShareSeryWatchResponse;
	market: GetVaultMarketShareSeryResponseMarket;
	perks: GetVaultMarketShareSeryResponsePerks;
	updates: Array<ListVaultMarketShareSeryUpdatesItem>;
	venue: GetVaultMarketShareMeResponseVenue;
	note: string;
}
export function GetVaultMarketShareSeryResponseFromJSON(json: any): GetVaultMarketShareSeryResponse {
	return GetVaultMarketShareSeryResponseFromJSONTyped(json, false);
}
export function GetVaultMarketShareSeryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareSeryResponse {
	if (json == null) return json;
	return {
		'series': ListVaultMarketShareSeriesItemFromJSON(json['series']),
		'depth': GetVaultMarketShareSeryBookResponseFromJSON(json['depth']),
		'tape': ((json['tape'] as Array<any>).map(ListVaultMarketShareSeryTapeItemFromJSON)),
		'holders': GetVaultMarketShareSeryResponseHoldersFromJSON(json['holders']),
		'buyouts': ((json['buyouts'] as Array<any>).map(GetVaultMarketShareSeryResponseBuyoutsFromJSON)),
		'my': !exists(json, 'my') ? undefined : GetVaultMarketShareSeryResponseMyFromJSON(json['my']),
		'drop': CreateVaultMarketShareSeryWatchResponseFromJSON(json['drop']),
		'market': GetVaultMarketShareSeryResponseMarketFromJSON(json['market']),
		'perks': GetVaultMarketShareSeryResponsePerksFromJSON(json['perks']),
		'updates': ((json['updates'] as Array<any>).map(ListVaultMarketShareSeryUpdatesItemFromJSON)),
		'venue': GetVaultMarketShareMeResponseVenueFromJSON(json['venue']),
		'note': json['note'],
	};
}
export function GetVaultMarketShareSeryResponseToJSON(value?: GetVaultMarketShareSeryResponse | null): any {
	if (value == null) return value;
	return {
		'series': ListVaultMarketShareSeriesItemToJSON(value.series),
		'depth': GetVaultMarketShareSeryBookResponseToJSON(value.depth),
		'tape': ((value.tape as Array<any>).map(ListVaultMarketShareSeryTapeItemToJSON)),
		'holders': GetVaultMarketShareSeryResponseHoldersToJSON(value.holders),
		'buyouts': ((value.buyouts as Array<any>).map(GetVaultMarketShareSeryResponseBuyoutsToJSON)),
		'my': GetVaultMarketShareSeryResponseMyToJSON(value.my),
		'drop': CreateVaultMarketShareSeryWatchResponseToJSON(value.drop),
		'market': GetVaultMarketShareSeryResponseMarketToJSON(value.market),
		'perks': GetVaultMarketShareSeryResponsePerksToJSON(value.perks),
		'updates': ((value.updates as Array<any>).map(ListVaultMarketShareSeryUpdatesItemToJSON)),
		'venue': GetVaultMarketShareMeResponseVenueToJSON(value.venue),
		'note': value.note,
	};
}
