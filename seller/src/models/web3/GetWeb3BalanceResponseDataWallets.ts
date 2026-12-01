export interface GetWeb3BalanceResponseDataWallets {
	walletId: string;
	family: GetWeb3BalanceResponseDataWalletsFamilyEnum;
	address: string;
	label?: string | null;
	isCrosslyWallet: boolean;
	heldBaseUnits?: string | null;
	status: GetWeb3BalanceResponseDataWalletsStatusEnum;
	withdrawalAddress: boolean;
	delegationHeadroomBaseUnits?: string | null;
	_native: Array<{ [key: string]: any; }>;
}
export enum GetWeb3BalanceResponseDataWalletsFamilyEnum {
	Solana = 'solana',
	Evm = 'evm'
}/**
*/
export enum GetWeb3BalanceResponseDataWalletsStatusEnum {
	Unavailable = 'unavailable',
	Read = 'read',
	NotLive = 'not_live',
	NotSolana = 'not_solana'
}
export function GetWeb3BalanceResponseDataWalletsFromJSON(json: any): GetWeb3BalanceResponseDataWallets {
	return GetWeb3BalanceResponseDataWalletsFromJSONTyped(json, false);
}
export function GetWeb3BalanceResponseDataWalletsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3BalanceResponseDataWallets {
	if (json == null) return json;
	return {
		'walletId': json['walletId'],
		'family': json['family'],
		'address': json['address'],
		'label': json['label'] ?? undefined,
		'isCrosslyWallet': json['isCrosslyWallet'],
		'heldBaseUnits': json['heldBaseUnits'] ?? undefined,
		'status': json['status'],
		'withdrawalAddress': json['withdrawalAddress'],
		'delegationHeadroomBaseUnits': json['delegationHeadroomBaseUnits'] ?? undefined,
		'_native': json['native'],
	};
}
export function GetWeb3BalanceResponseDataWalletsToJSON(value?: GetWeb3BalanceResponseDataWallets | null): any {
	if (value == null) return value;
	return {
		'walletId': value.walletId,
		'family': value.family,
		'address': value.address,
		'label': value.label,
		'isCrosslyWallet': value.isCrosslyWallet,
		'heldBaseUnits': value.heldBaseUnits,
		'status': value.status,
		'withdrawalAddress': value.withdrawalAddress,
		'delegationHeadroomBaseUnits': value.delegationHeadroomBaseUnits,
		'native': value._native,
	};
}
