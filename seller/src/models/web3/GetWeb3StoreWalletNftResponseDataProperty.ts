export interface GetWeb3StoreWalletNftResponseDataProperty {
	walletId: string;
	family: GetWeb3StoreWalletNftResponseDataPropertyFamilyEnum;
	address: string;
	label?: string | null;
}
export enum GetWeb3StoreWalletNftResponseDataPropertyFamilyEnum {
	Solana = 'solana',
	Evm = 'evm'
}
export function GetWeb3StoreWalletNftResponseDataPropertyFromJSON(json: any): GetWeb3StoreWalletNftResponseDataProperty {
	return GetWeb3StoreWalletNftResponseDataPropertyFromJSONTyped(json, false);
}
export function GetWeb3StoreWalletNftResponseDataPropertyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWeb3StoreWalletNftResponseDataProperty {
	if (json == null) return json;
	return {
		'walletId': json['walletId'],
		'family': json['family'],
		'address': json['address'],
		'label': json['label'] ?? undefined,
	};
}
export function GetWeb3StoreWalletNftResponseDataPropertyToJSON(value?: GetWeb3StoreWalletNftResponseDataProperty | null): any {
	if (value == null) return value;
	return {
		'walletId': value.walletId,
		'family': value.family,
		'address': value.address,
		'label': value.label,
	};
}
