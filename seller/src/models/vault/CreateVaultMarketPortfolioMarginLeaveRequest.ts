export interface CreateVaultMarketPortfolioMarginLeaveRequest {
	subaccountId: string;
}
export function CreateVaultMarketPortfolioMarginLeaveRequestFromJSON(json: any): CreateVaultMarketPortfolioMarginLeaveRequest {
	return CreateVaultMarketPortfolioMarginLeaveRequestFromJSONTyped(json, false);
}
export function CreateVaultMarketPortfolioMarginLeaveRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPortfolioMarginLeaveRequest {
	if (json == null) return json;
	return {
		'subaccountId': json['subaccountId'],
	};
}
export function CreateVaultMarketPortfolioMarginLeaveRequestToJSON(value?: CreateVaultMarketPortfolioMarginLeaveRequest | null): any {
	if (value == null) return value;
	return {
		'subaccountId': value.subaccountId,
	};
}
