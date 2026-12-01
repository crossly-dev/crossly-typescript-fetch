export interface CreateVaultMarketDcmLinkResponseOneOfAccount {
	accountId: string;
	kind: CreateVaultMarketDcmLinkResponseOneOfAccountKindEnum;
	label: string;
	subaccountId?: string | null;
}
export enum CreateVaultMarketDcmLinkResponseOneOfAccountKindEnum {
	Individual = 'individual',
	Subaccount = 'subaccount'
}
export function CreateVaultMarketDcmLinkResponseOneOfAccountFromJSON(json: any): CreateVaultMarketDcmLinkResponseOneOfAccount {
	return CreateVaultMarketDcmLinkResponseOneOfAccountFromJSONTyped(json, false);
}
export function CreateVaultMarketDcmLinkResponseOneOfAccountFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketDcmLinkResponseOneOfAccount {
	if (json == null) return json;
	return {
		'accountId': json['accountId'],
		'kind': json['kind'],
		'label': json['label'],
		'subaccountId': json['subaccountId'] ?? undefined,
	};
}
export function CreateVaultMarketDcmLinkResponseOneOfAccountToJSON(value?: CreateVaultMarketDcmLinkResponseOneOfAccount | null): any {
	if (value == null) return value;
	return {
		'accountId': value.accountId,
		'kind': value.kind,
		'label': value.label,
		'subaccountId': value.subaccountId,
	};
}
