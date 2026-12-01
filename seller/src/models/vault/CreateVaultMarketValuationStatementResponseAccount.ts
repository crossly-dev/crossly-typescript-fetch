export interface CreateVaultMarketValuationStatementResponseAccount {
	label: string;
	kind: CreateVaultMarketValuationStatementResponseAccountKindEnum;
	subaccountId?: string | null;
}
export enum CreateVaultMarketValuationStatementResponseAccountKindEnum {
	Individual = 'individual',
	Subaccount = 'subaccount'
}
export function CreateVaultMarketValuationStatementResponseAccountFromJSON(json: any): CreateVaultMarketValuationStatementResponseAccount {
	return CreateVaultMarketValuationStatementResponseAccountFromJSONTyped(json, false);
}
export function CreateVaultMarketValuationStatementResponseAccountFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketValuationStatementResponseAccount {
	if (json == null) return json;
	return {
		'label': json['label'],
		'kind': json['kind'],
		'subaccountId': json['subaccountId'] ?? undefined,
	};
}
export function CreateVaultMarketValuationStatementResponseAccountToJSON(value?: CreateVaultMarketValuationStatementResponseAccount | null): any {
	if (value == null) return value;
	return {
		'label': value.label,
		'kind': value.kind,
		'subaccountId': value.subaccountId,
	};
}
