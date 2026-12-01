export interface GetBuyerVaultMarketOptionPositionResponseAccount {
	label: string;
	kind: GetBuyerVaultMarketOptionPositionResponseAccountKindEnum;
	subaccountId?: string | null;
}
export enum GetBuyerVaultMarketOptionPositionResponseAccountKindEnum {
	Individual = 'individual',
	Subaccount = 'subaccount'
}
export function GetBuyerVaultMarketOptionPositionResponseAccountFromJSON(json: any): GetBuyerVaultMarketOptionPositionResponseAccount {
	return GetBuyerVaultMarketOptionPositionResponseAccountFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketOptionPositionResponseAccountFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionPositionResponseAccount {
	if (json == null) return json;
	return {
		'label': json['label'],
		'kind': json['kind'],
		'subaccountId': json['subaccountId'] ?? undefined,
	};
}
export function GetBuyerVaultMarketOptionPositionResponseAccountToJSON(value?: GetBuyerVaultMarketOptionPositionResponseAccount | null): any {
	if (value == null) return value;
	return {
		'label': value.label,
		'kind': value.kind,
		'subaccountId': value.subaccountId,
	};
}
