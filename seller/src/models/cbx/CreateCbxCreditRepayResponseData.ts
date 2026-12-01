export interface CreateCbxCreditRepayResponseData {
	appliedCents: number;
	remainingCents: number;
	duplicate: boolean;
}
export function CreateCbxCreditRepayResponseDataFromJSON(json: any): CreateCbxCreditRepayResponseData {
	return CreateCbxCreditRepayResponseDataFromJSONTyped(json, false);
}
export function CreateCbxCreditRepayResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCbxCreditRepayResponseData {
	if (json == null) return json;
	return {
		'appliedCents': json['appliedCents'],
		'remainingCents': json['remainingCents'],
		'duplicate': json['duplicate'],
	};
}
export function CreateCbxCreditRepayResponseDataToJSON(value?: CreateCbxCreditRepayResponseData | null): any {
	if (value == null) return value;
	return {
		'appliedCents': value.appliedCents,
		'remainingCents': value.remainingCents,
		'duplicate': value.duplicate,
	};
}
