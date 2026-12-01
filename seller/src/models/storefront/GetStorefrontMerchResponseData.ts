import { exists } from '../../runtime.ts';
import { GetStorefrontMerchResponseDataBrands, GetStorefrontMerchResponseDataBrandsFromJSON, GetStorefrontMerchResponseDataBrandsToJSON } from './GetStorefrontMerchResponseDataBrands.ts';
import { GetStorefrontMerchResponseDataCategories, GetStorefrontMerchResponseDataCategoriesFromJSON, GetStorefrontMerchResponseDataCategoriesToJSON } from './GetStorefrontMerchResponseDataCategories.ts';
import { GetStorefrontMerchResponseDataConditions, GetStorefrontMerchResponseDataConditionsFromJSON, GetStorefrontMerchResponseDataConditionsToJSON } from './GetStorefrontMerchResponseDataConditions.ts';
import { GetStorefrontMerchResponseDataPriceRangeCents, GetStorefrontMerchResponseDataPriceRangeCentsFromJSON, GetStorefrontMerchResponseDataPriceRangeCentsToJSON } from './GetStorefrontMerchResponseDataPriceRangeCents.ts';
import { ListListingTagsItem, ListListingTagsItemFromJSON, ListListingTagsItemToJSON } from '../listing/ListListingTagsItem.ts';
export interface GetStorefrontMerchResponseData {
	tags: Array<ListListingTagsItem>;
	categories: Array<GetStorefrontMerchResponseDataCategories>;
	conditions: Array<GetStorefrontMerchResponseDataConditions>;
	brands: Array<GetStorefrontMerchResponseDataBrands>;
	priceRangeCents?: GetStorefrontMerchResponseDataPriceRangeCents | null;
	listingCount: number;
}
export function GetStorefrontMerchResponseDataFromJSON(json: any): GetStorefrontMerchResponseData {
	return GetStorefrontMerchResponseDataFromJSONTyped(json, false);
}
export function GetStorefrontMerchResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontMerchResponseData {
	if (json == null) return json;
	return {
		'tags': ((json['tags'] as Array<any>).map(ListListingTagsItemFromJSON)),
		'categories': ((json['categories'] as Array<any>).map(GetStorefrontMerchResponseDataCategoriesFromJSON)),
		'conditions': ((json['conditions'] as Array<any>).map(GetStorefrontMerchResponseDataConditionsFromJSON)),
		'brands': ((json['brands'] as Array<any>).map(GetStorefrontMerchResponseDataBrandsFromJSON)),
		'priceRangeCents': !exists(json, 'priceRangeCents') ? undefined : GetStorefrontMerchResponseDataPriceRangeCentsFromJSON(json['priceRangeCents']),
		'listingCount': json['listingCount'],
	};
}
export function GetStorefrontMerchResponseDataToJSON(value?: GetStorefrontMerchResponseData | null): any {
	if (value == null) return value;
	return {
		'tags': ((value.tags as Array<any>).map(ListListingTagsItemToJSON)),
		'categories': ((value.categories as Array<any>).map(GetStorefrontMerchResponseDataCategoriesToJSON)),
		'conditions': ((value.conditions as Array<any>).map(GetStorefrontMerchResponseDataConditionsToJSON)),
		'brands': ((value.brands as Array<any>).map(GetStorefrontMerchResponseDataBrandsToJSON)),
		'priceRangeCents': GetStorefrontMerchResponseDataPriceRangeCentsToJSON(value.priceRangeCents),
		'listingCount': value.listingCount,
	};
}
