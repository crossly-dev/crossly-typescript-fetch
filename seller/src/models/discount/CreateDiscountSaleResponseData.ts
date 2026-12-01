export interface CreateDiscountSaleResponseData {
	runId: string;
	workflowId: string;
	/** The sale's name, for the toast ("Summer sale is starting"). */
	name: string;
}
export function CreateDiscountSaleResponseDataFromJSON(json: any): CreateDiscountSaleResponseData {
	return CreateDiscountSaleResponseDataFromJSONTyped(json, false);
}
export function CreateDiscountSaleResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateDiscountSaleResponseData {
	if (json == null) return json;
	return {
		'runId': json['runId'],
		'workflowId': json['workflowId'],
		'name': json['name'],
	};
}
export function CreateDiscountSaleResponseDataToJSON(value?: CreateDiscountSaleResponseData | null): any {
	if (value == null) return value;
	return {
		'runId': value.runId,
		'workflowId': value.workflowId,
		'name': value.name,
	};
}
