import { exists } from '../../runtime.ts';
import { GetInventoryCatalogMatchResponseSuggestions, GetInventoryCatalogMatchResponseSuggestionsFromJSON, GetInventoryCatalogMatchResponseSuggestionsToJSON } from './GetInventoryCatalogMatchResponseSuggestions.ts';
export interface GetInventoryCatalogMatchResponse {
	inventoryItemId?: string;
	boundMarketSkuId?: string | null;
	bound?: { [key: string]: object; } | null;
	suggestions?: Array<GetInventoryCatalogMatchResponseSuggestions>;
}
export function GetInventoryCatalogMatchResponseFromJSON(json: any): GetInventoryCatalogMatchResponse {
	return GetInventoryCatalogMatchResponseFromJSONTyped(json, false);
}
export function GetInventoryCatalogMatchResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryCatalogMatchResponse {
	if (json == null) return json;
	return {
		'inventoryItemId': json['inventoryItemId'] ?? undefined,
		'boundMarketSkuId': json['boundMarketSkuId'] ?? undefined,
		'bound': json['bound'] ?? undefined,
		'suggestions': !exists(json, 'suggestions') ? undefined : ((json['suggestions'] as Array<any>).map(GetInventoryCatalogMatchResponseSuggestionsFromJSON)),
	};
}
export function GetInventoryCatalogMatchResponseToJSON(value?: GetInventoryCatalogMatchResponse | null): any {
	if (value == null) return value;
	return {
		'inventoryItemId': value.inventoryItemId,
		'boundMarketSkuId': value.boundMarketSkuId,
		'bound': value.bound,
		'suggestions': value.suggestions === undefined ? undefined : ((value.suggestions as Array<any>).map(GetInventoryCatalogMatchResponseSuggestionsToJSON)),
	};
}
