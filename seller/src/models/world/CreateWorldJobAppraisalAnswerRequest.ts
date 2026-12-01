export interface CreateWorldJobAppraisalAnswerRequest {
	valueCents: number;
	note?: string | null;
}
export function CreateWorldJobAppraisalAnswerRequestFromJSON(json: any): CreateWorldJobAppraisalAnswerRequest {
	return CreateWorldJobAppraisalAnswerRequestFromJSONTyped(json, false);
}
export function CreateWorldJobAppraisalAnswerRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldJobAppraisalAnswerRequest {
	if (json == null) return json;
	return {
		'valueCents': json['valueCents'],
		'note': json['note'] ?? undefined,
	};
}
export function CreateWorldJobAppraisalAnswerRequestToJSON(value?: CreateWorldJobAppraisalAnswerRequest | null): any {
	if (value == null) return value;
	return {
		'valueCents': value.valueCents,
		'note': value.note,
	};
}
