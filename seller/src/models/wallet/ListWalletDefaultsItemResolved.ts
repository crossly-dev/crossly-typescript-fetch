/** What resolves today (the stored choice, the only wallet, the Crossly wallet), or null = none. */
export interface ListWalletDefaultsItemResolved {
	source: ListWalletDefaultsItemResolvedSourceEnum;
	label?: string | null;
	address: string;
	family: ListWalletDefaultsItemResolvedFamilyEnum;
	walletId: string;
	isCrosslyWallet: boolean;
}
export enum ListWalletDefaultsItemResolvedSourceEnum {
	Default = 'default',
	Override = 'override',
	StoreDefault = 'store_default',
	StoreOldest = 'store_oldest',
	OnlyWallet = 'only_wallet',
	CrosslyWallet = 'crossly_wallet',
	CbxSubject = 'cbx_subject'
}/**
*/
export enum ListWalletDefaultsItemResolvedFamilyEnum {
	Solana = 'solana',
	Evm = 'evm'
}
export function ListWalletDefaultsItemResolvedFromJSON(json: any): ListWalletDefaultsItemResolved {
	return ListWalletDefaultsItemResolvedFromJSONTyped(json, false);
}
export function ListWalletDefaultsItemResolvedFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWalletDefaultsItemResolved {
	if (json == null) return json;
	return {
		'source': json['source'],
		'label': json['label'] ?? undefined,
		'address': json['address'],
		'family': json['family'],
		'walletId': json['walletId'],
		'isCrosslyWallet': json['isCrosslyWallet'],
	};
}
export function ListWalletDefaultsItemResolvedToJSON(value?: ListWalletDefaultsItemResolved | null): any {
	if (value == null) return value;
	return {
		'source': value.source,
		'label': value.label,
		'address': value.address,
		'family': value.family,
		'walletId': value.walletId,
		'isCrosslyWallet': value.isCrosslyWallet,
	};
}
