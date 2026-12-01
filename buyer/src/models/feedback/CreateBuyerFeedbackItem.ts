export interface CreateBuyerFeedbackItem {
	purchaseId: string;
	ok: boolean;
	error?: string | null;
}
export function CreateBuyerFeedbackItemFromJSON(json: any): CreateBuyerFeedbackItem {
	return CreateBuyerFeedbackItemFromJSONTyped(json, false);
}
export function CreateBuyerFeedbackItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerFeedbackItem {
	if (json == null) return json;
	return {
		'purchaseId': json['purchaseId'],
		'ok': json['ok'],
		'error': json['error'] ?? undefined,
	};
}
export function CreateBuyerFeedbackItemToJSON(value?: CreateBuyerFeedbackItem | null): any {
	if (value == null) return value;
	return {
		'purchaseId': value.purchaseId,
		'ok': value.ok,
		'error': value.error,
	};
}
