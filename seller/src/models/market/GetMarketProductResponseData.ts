import { exists } from '../../runtime.ts';
import { GetMarketProductResponseDataMetal, GetMarketProductResponseDataMetalFromJSON, GetMarketProductResponseDataMetalToJSON } from './GetMarketProductResponseDataMetal.ts';
import { GetMarketProductResponseDataProduct, GetMarketProductResponseDataProductFromJSON, GetMarketProductResponseDataProductToJSON } from './GetMarketProductResponseDataProduct.ts';
import { GetMarketProductResponseDataVariants, GetMarketProductResponseDataVariantsFromJSON, GetMarketProductResponseDataVariantsToJSON } from './GetMarketProductResponseDataVariants.ts';
export interface GetMarketProductResponseData {
	product: GetMarketProductResponseDataProduct;
	variants: Array<GetMarketProductResponseDataVariants>;
	metal?: GetMarketProductResponseDataMetal | null;
}
export function GetMarketProductResponseDataFromJSON(json: any): GetMarketProductResponseData {
	return GetMarketProductResponseDataFromJSONTyped(json, false);
}
export function GetMarketProductResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMarketProductResponseData {
	if (json == null) return json;
	return {
		'product': GetMarketProductResponseDataProductFromJSON(json['product']),
		'variants': ((json['variants'] as Array<any>).map(GetMarketProductResponseDataVariantsFromJSON)),
		'metal': !exists(json, 'metal') ? undefined : GetMarketProductResponseDataMetalFromJSON(json['metal']),
	};
}
export function GetMarketProductResponseDataToJSON(value?: GetMarketProductResponseData | null): any {
	if (value == null) return value;
	return {
		'product': GetMarketProductResponseDataProductToJSON(value.product),
		'variants': ((value.variants as Array<any>).map(GetMarketProductResponseDataVariantsToJSON)),
		'metal': GetMarketProductResponseDataMetalToJSON(value.metal),
	};
}
