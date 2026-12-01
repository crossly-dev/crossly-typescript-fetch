export interface CreateWorldHallLoanRequest {
	vaultItemId: string;
	credit?: CreateWorldHallLoanRequestCreditEnum;
}
export enum CreateWorldHallLoanRequestCreditEnum {
	nameOption = 'name',
	anonymous = 'anonymous'
}
export function CreateWorldHallLoanRequestFromJSON(json: any): CreateWorldHallLoanRequest {
	return CreateWorldHallLoanRequestFromJSONTyped(json, false);
}
export function CreateWorldHallLoanRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldHallLoanRequest {
	if (json == null) return json;
	return {
		'vaultItemId': json['vaultItemId'],
		'credit': json['credit'] ?? undefined,
	};
}
export function CreateWorldHallLoanRequestToJSON(value?: CreateWorldHallLoanRequest | null): any {
	if (value == null) return value;
	return {
		'vaultItemId': value.vaultItemId,
		'credit': value.credit,
	};
}
