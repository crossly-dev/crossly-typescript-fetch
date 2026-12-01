import { exists } from '../../runtime.ts';
import { GetVaultMarketGemRateResponseCategory, GetVaultMarketGemRateResponseCategoryFromJSON, GetVaultMarketGemRateResponseCategoryToJSON } from './GetVaultMarketGemRateResponseCategory.ts';
import { GetVaultMarketGemRateResponseItem, GetVaultMarketGemRateResponseItemFromJSON, GetVaultMarketGemRateResponseItemToJSON } from './GetVaultMarketGemRateResponseItem.ts';
export interface GetVaultMarketGemRateResponse {
	bookKey: string;
	categorySlug?: string | null;
	item: GetVaultMarketGemRateResponseItem;
	category?: GetVaultMarketGemRateResponseCategory | null;
	gemFloors: { [key: string]: any; };
}
export function GetVaultMarketGemRateResponseFromJSON(json: any): GetVaultMarketGemRateResponse {
	return GetVaultMarketGemRateResponseFromJSONTyped(json, false);
}
export function GetVaultMarketGemRateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketGemRateResponse {
	if (json == null) return json;
	return {
		'bookKey': json['bookKey'],
		'categorySlug': json['categorySlug'] ?? undefined,
		'item': GetVaultMarketGemRateResponseItemFromJSON(json['item']),
		'category': !exists(json, 'category') ? undefined : GetVaultMarketGemRateResponseCategoryFromJSON(json['category']),
		'gemFloors': json['gemFloors'],
	};
}
export function GetVaultMarketGemRateResponseToJSON(value?: GetVaultMarketGemRateResponse | null): any {
	if (value == null) return value;
	return {
		'bookKey': value.bookKey,
		'categorySlug': value.categorySlug,
		'item': GetVaultMarketGemRateResponseItemToJSON(value.item),
		'category': GetVaultMarketGemRateResponseCategoryToJSON(value.category),
		'gemFloors': value.gemFloors,
	};
}
