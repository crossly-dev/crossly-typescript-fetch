export interface CreateVaultMarketPredictionSettlementDisputeResponse {
	settlementId: string;
	status: string;
}
export function CreateVaultMarketPredictionSettlementDisputeResponseFromJSON(json: any): CreateVaultMarketPredictionSettlementDisputeResponse {
	return CreateVaultMarketPredictionSettlementDisputeResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketPredictionSettlementDisputeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPredictionSettlementDisputeResponse {
	if (json == null) return json;
	return {
		'settlementId': json['settlementId'],
		'status': json['status'],
	};
}
export function CreateVaultMarketPredictionSettlementDisputeResponseToJSON(value?: CreateVaultMarketPredictionSettlementDisputeResponse | null): any {
	if (value == null) return value;
	return {
		'settlementId': value.settlementId,
		'status': value.status,
	};
}
