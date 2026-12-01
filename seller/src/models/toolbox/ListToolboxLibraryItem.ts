import { exists } from '../../runtime.ts';
import { ListToolboxAssetsItem, ListToolboxAssetsItemFromJSON, ListToolboxAssetsItemToJSON } from './ListToolboxAssetsItem.ts';
import { ListToolboxLibraryItemPurchase, ListToolboxLibraryItemPurchaseFromJSON, ListToolboxLibraryItemPurchaseToJSON } from './ListToolboxLibraryItemPurchase.ts';
export interface ListToolboxLibraryItem {
	asset: ListToolboxAssetsItem;
	licence: ListToolboxLibraryItemLicenceEnum;
	purchase?: ListToolboxLibraryItemPurchase | null;
	lastUsedAt?: string | null;
}
export enum ListToolboxLibraryItemLicenceEnum {
	Free = 'free',
	Purchased = 'purchased',
	Own = 'own'
}
export function ListToolboxLibraryItemFromJSON(json: any): ListToolboxLibraryItem {
	return ListToolboxLibraryItemFromJSONTyped(json, false);
}
export function ListToolboxLibraryItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListToolboxLibraryItem {
	if (json == null) return json;
	return {
		'asset': ListToolboxAssetsItemFromJSON(json['asset']),
		'licence': json['licence'],
		'purchase': !exists(json, 'purchase') ? undefined : ListToolboxLibraryItemPurchaseFromJSON(json['purchase']),
		'lastUsedAt': json['lastUsedAt'] ?? undefined,
	};
}
export function ListToolboxLibraryItemToJSON(value?: ListToolboxLibraryItem | null): any {
	if (value == null) return value;
	return {
		'asset': ListToolboxAssetsItemToJSON(value.asset),
		'licence': value.licence,
		'purchase': ListToolboxLibraryItemPurchaseToJSON(value.purchase),
		'lastUsedAt': value.lastUsedAt,
	};
}
