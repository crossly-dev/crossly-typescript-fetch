/**
 * What a manual stock edit on the item page does here (shared/constants/stock-push.ts): `own` is the account's
 * choice (null = follows the store), `storeDefault` the store's, `effective` the one that applies.
 */
export interface ListChannelAccountsItemStockPush {
	effective: ListChannelAccountsItemStockPushEffectiveEnum;
	own?: ListChannelAccountsItemStockPushOwnEnum;
	storeDefault: ListChannelAccountsItemStockPushStoreDefaultEnum;
}
export enum ListChannelAccountsItemStockPushEffectiveEnum {
	Always = 'always',
	Never = 'never',
	Ask = 'ask'
}/**
*/
export enum ListChannelAccountsItemStockPushOwnEnum {
	Always = 'always',
	Never = 'never',
	Ask = 'ask'
}/**
*/
export enum ListChannelAccountsItemStockPushStoreDefaultEnum {
	Always = 'always',
	Never = 'never',
	Ask = 'ask'
}
export function ListChannelAccountsItemStockPushFromJSON(json: any): ListChannelAccountsItemStockPush {
	return ListChannelAccountsItemStockPushFromJSONTyped(json, false);
}
export function ListChannelAccountsItemStockPushFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListChannelAccountsItemStockPush {
	if (json == null) return json;
	return {
		'effective': json['effective'],
		'own': json['own'] ?? undefined,
		'storeDefault': json['storeDefault'],
	};
}
export function ListChannelAccountsItemStockPushToJSON(value?: ListChannelAccountsItemStockPush | null): any {
	if (value == null) return value;
	return {
		'effective': value.effective,
		'own': value.own,
		'storeDefault': value.storeDefault,
	};
}
