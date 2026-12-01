import { exists } from '../../runtime.ts';
import { GetVaultMarketKeyStatResponseGemRateOneOf1Category, GetVaultMarketKeyStatResponseGemRateOneOf1CategoryFromJSON, GetVaultMarketKeyStatResponseGemRateOneOf1CategoryToJSON } from './GetVaultMarketKeyStatResponseGemRateOneOf1Category.ts';
import { GetVaultMarketKeyStatResponseGemRateOneOf1Item, GetVaultMarketKeyStatResponseGemRateOneOf1ItemFromJSON, GetVaultMarketKeyStatResponseGemRateOneOf1ItemToJSON } from './GetVaultMarketKeyStatResponseGemRateOneOf1Item.ts';
export interface GetVaultMarketKeyStatResponseGemRate {
	error?: string;
	bookKey?: string;
	categorySlug?: string | null;
	item?: GetVaultMarketKeyStatResponseGemRateOneOf1Item;
	category?: GetVaultMarketKeyStatResponseGemRateOneOf1Category | null;
	gemFloors?: { [key: string]: any; };
}
export function GetVaultMarketKeyStatResponseGemRateFromJSON(json: any): GetVaultMarketKeyStatResponseGemRate {
	return GetVaultMarketKeyStatResponseGemRateFromJSONTyped(json, false);
}
export function GetVaultMarketKeyStatResponseGemRateFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketKeyStatResponseGemRate {
	if (json == null) return json;
	return {
		'error': json['error'] ?? undefined,
		'bookKey': json['bookKey'] ?? undefined,
		'categorySlug': json['categorySlug'] ?? undefined,
		'item': !exists(json, 'item') ? undefined : GetVaultMarketKeyStatResponseGemRateOneOf1ItemFromJSON(json['item']),
		'category': !exists(json, 'category') ? undefined : GetVaultMarketKeyStatResponseGemRateOneOf1CategoryFromJSON(json['category']),
		'gemFloors': json['gemFloors'] ?? undefined,
	};
}
export function GetVaultMarketKeyStatResponseGemRateToJSON(value?: GetVaultMarketKeyStatResponseGemRate | null): any {
	if (value == null) return value;
	return {
		'error': value.error,
		'bookKey': value.bookKey,
		'categorySlug': value.categorySlug,
		'item': GetVaultMarketKeyStatResponseGemRateOneOf1ItemToJSON(value.item),
		'category': GetVaultMarketKeyStatResponseGemRateOneOf1CategoryToJSON(value.category),
		'gemFloors': value.gemFloors,
	};
}
