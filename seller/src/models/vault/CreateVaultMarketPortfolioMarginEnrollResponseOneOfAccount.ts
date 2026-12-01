export interface CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccount {
	accountId: string;
	kind: CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccountKindEnum;
	label: string;
	subaccountId?: string | null;
	entityId?: string | null;
}
export enum CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccountKindEnum {
	Individual = 'individual',
	Subaccount = 'subaccount'
}
export function CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccountFromJSON(json: any): CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccount {
	return CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccountFromJSONTyped(json, false);
}
export function CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccountFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccount {
	if (json == null) return json;
	return {
		'accountId': json['accountId'],
		'kind': json['kind'],
		'label': json['label'],
		'subaccountId': json['subaccountId'] ?? undefined,
		'entityId': json['entityId'] ?? undefined,
	};
}
export function CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccountToJSON(value?: CreateVaultMarketPortfolioMarginEnrollResponseOneOfAccount | null): any {
	if (value == null) return value;
	return {
		'accountId': value.accountId,
		'kind': value.kind,
		'label': value.label,
		'subaccountId': value.subaccountId,
		'entityId': value.entityId,
	};
}
