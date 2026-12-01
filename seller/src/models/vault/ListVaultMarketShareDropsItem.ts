import { CreateVaultMarketShareSeryWatchResponse, CreateVaultMarketShareSeryWatchResponseFromJSON, CreateVaultMarketShareSeryWatchResponseToJSON } from './CreateVaultMarketShareSeryWatchResponse.ts';
import { ListVaultMarketShareSeriesItem, ListVaultMarketShareSeriesItemFromJSON, ListVaultMarketShareSeriesItemToJSON } from './ListVaultMarketShareSeriesItem.ts';
export interface ListVaultMarketShareDropsItem {
	series: ListVaultMarketShareSeriesItem;
	drop: CreateVaultMarketShareSeryWatchResponse;
}
export function ListVaultMarketShareDropsItemFromJSON(json: any): ListVaultMarketShareDropsItem {
	return ListVaultMarketShareDropsItemFromJSONTyped(json, false);
}
export function ListVaultMarketShareDropsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketShareDropsItem {
	if (json == null) return json;
	return {
		'series': ListVaultMarketShareSeriesItemFromJSON(json['series']),
		'drop': CreateVaultMarketShareSeryWatchResponseFromJSON(json['drop']),
	};
}
export function ListVaultMarketShareDropsItemToJSON(value?: ListVaultMarketShareDropsItem | null): any {
	if (value == null) return value;
	return {
		'series': ListVaultMarketShareSeriesItemToJSON(value.series),
		'drop': CreateVaultMarketShareSeryWatchResponseToJSON(value.drop),
	};
}
