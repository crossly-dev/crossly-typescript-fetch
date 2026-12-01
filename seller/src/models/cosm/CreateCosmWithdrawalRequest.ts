export interface CreateCosmWithdrawalRequest {
	subjectId: string;
	baseUnits: string;
	externalId: string;
}
export function CreateCosmWithdrawalRequestFromJSON(json: any): CreateCosmWithdrawalRequest {
	return CreateCosmWithdrawalRequestFromJSONTyped(json, false);
}
export function CreateCosmWithdrawalRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmWithdrawalRequest {
	if (json == null) return json;
	return {
		'subjectId': json['subjectId'],
		'baseUnits': json['baseUnits'],
		'externalId': json['externalId'],
	};
}
export function CreateCosmWithdrawalRequestToJSON(value?: CreateCosmWithdrawalRequest | null): any {
	if (value == null) return value;
	return {
		'subjectId': value.subjectId,
		'baseUnits': value.baseUnits,
		'externalId': value.externalId,
	};
}
