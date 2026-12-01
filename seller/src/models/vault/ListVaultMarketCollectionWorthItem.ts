import { GetVaultMarketValueResponseKeysMark, GetVaultMarketValueResponseKeysMarkFromJSON, GetVaultMarketValueResponseKeysMarkToJSON } from './GetVaultMarketValueResponseKeysMark.ts';
export interface ListVaultMarketCollectionWorthItem {
	id: string;
	title: string;
	imageUrl?: string | null;
	skuId?: string | null;
	variantId?: string | null;
	condition: string;
	gradeKey?: string | null;
	bookKey?: string | null;
	mark: GetVaultMarketValueResponseKeysMark;
	watching: boolean;
	depositable: boolean;
}
export function ListVaultMarketCollectionWorthItemFromJSON(json: any): ListVaultMarketCollectionWorthItem {
	return ListVaultMarketCollectionWorthItemFromJSONTyped(json, false);
}
export function ListVaultMarketCollectionWorthItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketCollectionWorthItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'title': json['title'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'skuId': json['skuId'] ?? undefined,
		'variantId': json['variantId'] ?? undefined,
		'condition': json['condition'],
		'gradeKey': json['gradeKey'] ?? undefined,
		'bookKey': json['bookKey'] ?? undefined,
		'mark': GetVaultMarketValueResponseKeysMarkFromJSON(json['mark']),
		'watching': json['watching'],
		'depositable': json['depositable'],
	};
}
export function ListVaultMarketCollectionWorthItemToJSON(value?: ListVaultMarketCollectionWorthItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'title': value.title,
		'imageUrl': value.imageUrl,
		'skuId': value.skuId,
		'variantId': value.variantId,
		'condition': value.condition,
		'gradeKey': value.gradeKey,
		'bookKey': value.bookKey,
		'mark': GetVaultMarketValueResponseKeysMarkToJSON(value.mark),
		'watching': value.watching,
		'depositable': value.depositable,
	};
}
