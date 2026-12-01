export interface CreateVaultMarketPredictionOrderBatchCancelResponseResultsItem {
	id: string;
	ok: boolean;
	order: any | null;
	error: any | null;
}
export function CreateVaultMarketPredictionOrderBatchCancelResponseResultsItemFromJSON(json: any): CreateVaultMarketPredictionOrderBatchCancelResponseResultsItem {
	return CreateVaultMarketPredictionOrderBatchCancelResponseResultsItemFromJSONTyped(json, false);
}
export function CreateVaultMarketPredictionOrderBatchCancelResponseResultsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPredictionOrderBatchCancelResponseResultsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'ok': json['ok'],
		'order': json['order'],
		'error': json['error'],
	};
}
export function CreateVaultMarketPredictionOrderBatchCancelResponseResultsItemToJSON(value?: CreateVaultMarketPredictionOrderBatchCancelResponseResultsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'ok': value.ok,
		'order': value.order,
		'error': value.error,
	};
}
