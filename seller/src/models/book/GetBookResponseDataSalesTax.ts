import { GetBookResponseDataSalesTaxCrosslyNotCollected, GetBookResponseDataSalesTaxCrosslyNotCollectedFromJSON, GetBookResponseDataSalesTaxCrosslyNotCollectedToJSON } from './GetBookResponseDataSalesTaxCrosslyNotCollected.ts';
import { GetBookResponseDataSalesTaxMarketplaceCollected, GetBookResponseDataSalesTaxMarketplaceCollectedFromJSON, GetBookResponseDataSalesTaxMarketplaceCollectedToJSON } from './GetBookResponseDataSalesTaxMarketplaceCollected.ts';
export interface GetBookResponseDataSalesTax {
	marketplaceCollected: Array<GetBookResponseDataSalesTaxMarketplaceCollected>;
	crosslyNotCollected: GetBookResponseDataSalesTaxCrosslyNotCollected;
}
export function GetBookResponseDataSalesTaxFromJSON(json: any): GetBookResponseDataSalesTax {
	return GetBookResponseDataSalesTaxFromJSONTyped(json, false);
}
export function GetBookResponseDataSalesTaxFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBookResponseDataSalesTax {
	if (json == null) return json;
	return {
		'marketplaceCollected': ((json['marketplaceCollected'] as Array<any>).map(GetBookResponseDataSalesTaxMarketplaceCollectedFromJSON)),
		'crosslyNotCollected': GetBookResponseDataSalesTaxCrosslyNotCollectedFromJSON(json['crosslyNotCollected']),
	};
}
export function GetBookResponseDataSalesTaxToJSON(value?: GetBookResponseDataSalesTax | null): any {
	if (value == null) return value;
	return {
		'marketplaceCollected': ((value.marketplaceCollected as Array<any>).map(GetBookResponseDataSalesTaxMarketplaceCollectedToJSON)),
		'crosslyNotCollected': GetBookResponseDataSalesTaxCrosslyNotCollectedToJSON(value.crosslyNotCollected),
	};
}
