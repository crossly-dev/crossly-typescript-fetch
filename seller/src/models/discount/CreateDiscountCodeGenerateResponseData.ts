export interface CreateDiscountCodeGenerateResponseData {
	batchId: string;
	generated: number;
}
export function CreateDiscountCodeGenerateResponseDataFromJSON(json: any): CreateDiscountCodeGenerateResponseData {
	return CreateDiscountCodeGenerateResponseDataFromJSONTyped(json, false);
}
export function CreateDiscountCodeGenerateResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountCodeGenerateResponseData {
	if (json == null) return json;
	return {
		'batchId': json['batchId'],
		'generated': json['generated'],
	};
}
export function CreateDiscountCodeGenerateResponseDataToJSON(value?: CreateDiscountCodeGenerateResponseData | null): any {
	if (value == null) return value;
	return {
		'batchId': value.batchId,
		'generated': value.generated,
	};
}
