export interface CreateVaultMarketPredictionOrderBatchResponseResultsItem {
	ok: boolean;
	order: any | null;
	error: any | null;
	clientOrderId?: string | null;
	code?: string | null;
}
export function CreateVaultMarketPredictionOrderBatchResponseResultsItemFromJSON(json: any): CreateVaultMarketPredictionOrderBatchResponseResultsItem {
	return CreateVaultMarketPredictionOrderBatchResponseResultsItemFromJSONTyped(json, false);
}
export function CreateVaultMarketPredictionOrderBatchResponseResultsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPredictionOrderBatchResponseResultsItem {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'order': json['order'],
		'error': json['error'],
		'clientOrderId': json['clientOrderId'] ?? undefined,
		'code': json['code'] ?? undefined,
	};
}
export function CreateVaultMarketPredictionOrderBatchResponseResultsItemToJSON(value?: CreateVaultMarketPredictionOrderBatchResponseResultsItem | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'order': value.order,
		'error': value.error,
		'clientOrderId': value.clientOrderId,
		'code': value.code,
	};
}
