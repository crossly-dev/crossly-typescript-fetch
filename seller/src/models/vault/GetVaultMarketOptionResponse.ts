import { exists } from '../../runtime.ts';
import { GetVaultMarketOptionResponseProduct, GetVaultMarketOptionResponseProductFromJSON, GetVaultMarketOptionResponseProductToJSON } from './GetVaultMarketOptionResponseProduct.ts';
import { GetVaultMarketOptionResponseRuleBook, GetVaultMarketOptionResponseRuleBookFromJSON, GetVaultMarketOptionResponseRuleBookToJSON } from './GetVaultMarketOptionResponseRuleBook.ts';
import { GetVaultMarketOptionResponseVenue, GetVaultMarketOptionResponseVenueFromJSON, GetVaultMarketOptionResponseVenueToJSON } from './GetVaultMarketOptionResponseVenue.ts';
import { ListVaultMarketOptionSeriesItem, ListVaultMarketOptionSeriesItemFromJSON, ListVaultMarketOptionSeriesItemToJSON } from './ListVaultMarketOptionSeriesItem.ts';
export interface GetVaultMarketOptionResponse {
	venue: GetVaultMarketOptionResponseVenue;
	series: Array<ListVaultMarketOptionSeriesItem>;
	ruleBook?: GetVaultMarketOptionResponseRuleBook | null;
	product: GetVaultMarketOptionResponseProduct;
}
export function GetVaultMarketOptionResponseFromJSON(json: any): GetVaultMarketOptionResponse {
	return GetVaultMarketOptionResponseFromJSONTyped(json, false);
}
export function GetVaultMarketOptionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionResponse {
	if (json == null) return json;
	return {
		'venue': GetVaultMarketOptionResponseVenueFromJSON(json['venue']),
		'series': ((json['series'] as Array<any>).map(ListVaultMarketOptionSeriesItemFromJSON)),
		'ruleBook': !exists(json, 'ruleBook') ? undefined : GetVaultMarketOptionResponseRuleBookFromJSON(json['ruleBook']),
		'product': GetVaultMarketOptionResponseProductFromJSON(json['product']),
	};
}
export function GetVaultMarketOptionResponseToJSON(value?: GetVaultMarketOptionResponse | null): any {
	if (value == null) return value;
	return {
		'venue': GetVaultMarketOptionResponseVenueToJSON(value.venue),
		'series': ((value.series as Array<any>).map(ListVaultMarketOptionSeriesItemToJSON)),
		'ruleBook': GetVaultMarketOptionResponseRuleBookToJSON(value.ruleBook),
		'product': GetVaultMarketOptionResponseProductToJSON(value.product),
	};
}
