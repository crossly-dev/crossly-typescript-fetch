export interface CreateVaultMarketHallLoanCreditResponse {
	id: string;
	credit: CreateVaultMarketHallLoanCreditResponseCreditEnum;
}
export enum CreateVaultMarketHallLoanCreditResponseCreditEnum {
	nameOption = 'name',
	anonymous = 'anonymous'
}
export function CreateVaultMarketHallLoanCreditResponseFromJSON(json: any): CreateVaultMarketHallLoanCreditResponse {
	return CreateVaultMarketHallLoanCreditResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketHallLoanCreditResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketHallLoanCreditResponse {
	if (json == null) return json;
	return {
		'id': json['id'],
		'credit': json['credit'],
	};
}
export function CreateVaultMarketHallLoanCreditResponseToJSON(value?: CreateVaultMarketHallLoanCreditResponse | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'credit': value.credit,
	};
}
