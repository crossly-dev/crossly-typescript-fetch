import { exists } from '../../runtime.ts';
import { GetBuyerPreferenceResponseDataBrands, GetBuyerPreferenceResponseDataBrandsFromJSON, GetBuyerPreferenceResponseDataBrandsToJSON } from './GetBuyerPreferenceResponseDataBrands.ts';
import { GetBuyerPreferenceResponseDataPriceBand, GetBuyerPreferenceResponseDataPriceBandFromJSON, GetBuyerPreferenceResponseDataPriceBandToJSON } from './GetBuyerPreferenceResponseDataPriceBand.ts';
import { GetBuyerPreferenceResponseDataRetailers, GetBuyerPreferenceResponseDataRetailersFromJSON, GetBuyerPreferenceResponseDataRetailersToJSON } from './GetBuyerPreferenceResponseDataRetailers.ts';
export interface GetBuyerPreferenceResponseData {
	/** Retailers they shop, most-seen first. */
	retailers: Array<GetBuyerPreferenceResponseDataRetailers>;
	/** What they look at, by catalog brand where we could resolve one. */
	brands: Array<GetBuyerPreferenceResponseDataBrands>;
	priceBand?: GetBuyerPreferenceResponseDataPriceBand | null;
	/** How much of what they want we can actually supply. */
	matchRate?: number | null;
	observations: number;
}
export function GetBuyerPreferenceResponseDataFromJSON(json: any): GetBuyerPreferenceResponseData {
	return GetBuyerPreferenceResponseDataFromJSONTyped(json, false);
}
export function GetBuyerPreferenceResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerPreferenceResponseData {
	if (json == null) return json;
	return {
		'retailers': ((json['retailers'] as Array<any>).map(GetBuyerPreferenceResponseDataRetailersFromJSON)),
		'brands': ((json['brands'] as Array<any>).map(GetBuyerPreferenceResponseDataBrandsFromJSON)),
		'priceBand': !exists(json, 'priceBand') ? undefined : GetBuyerPreferenceResponseDataPriceBandFromJSON(json['priceBand']),
		'matchRate': json['matchRate'] ?? undefined,
		'observations': json['observations'],
	};
}
export function GetBuyerPreferenceResponseDataToJSON(value?: GetBuyerPreferenceResponseData | null): any {
	if (value == null) return value;
	return {
		'retailers': ((value.retailers as Array<any>).map(GetBuyerPreferenceResponseDataRetailersToJSON)),
		'brands': ((value.brands as Array<any>).map(GetBuyerPreferenceResponseDataBrandsToJSON)),
		'priceBand': GetBuyerPreferenceResponseDataPriceBandToJSON(value.priceBand),
		'matchRate': value.matchRate,
		'observations': value.observations,
	};
}
