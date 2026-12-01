export interface CreateCosmWithdrawalResponseData {
	id: string;
	baseUnits: string;
	destinationAddress: string;
	status: string;
}
export function CreateCosmWithdrawalResponseDataFromJSON(json: any): CreateCosmWithdrawalResponseData {
	return CreateCosmWithdrawalResponseDataFromJSONTyped(json, false);
}
export function CreateCosmWithdrawalResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmWithdrawalResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'baseUnits': json['baseUnits'],
		'destinationAddress': json['destinationAddress'],
		'status': json['status'],
	};
}
export function CreateCosmWithdrawalResponseDataToJSON(value?: CreateCosmWithdrawalResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'baseUnits': value.baseUnits,
		'destinationAddress': value.destinationAddress,
		'status': value.status,
	};
}
