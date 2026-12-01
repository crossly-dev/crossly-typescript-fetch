export interface GetVaultMarketSupplyBatchResponse {
	batchId: string;
	units: number;
	labelUrl?: string | null;
	trackingCode?: string | null;
	labelError?: string | null;
	createdAt: string;
}
export function GetVaultMarketSupplyBatchResponseFromJSON(json: any): GetVaultMarketSupplyBatchResponse {
	return GetVaultMarketSupplyBatchResponseFromJSONTyped(json, false);
}
export function GetVaultMarketSupplyBatchResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketSupplyBatchResponse {
	if (json == null) return json;
	return {
		'batchId': json['batchId'],
		'units': json['units'],
		'labelUrl': json['labelUrl'] ?? undefined,
		'trackingCode': json['trackingCode'] ?? undefined,
		'labelError': json['labelError'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function GetVaultMarketSupplyBatchResponseToJSON(value?: GetVaultMarketSupplyBatchResponse | null): any {
	if (value == null) return value;
	return {
		'batchId': value.batchId,
		'units': value.units,
		'labelUrl': value.labelUrl,
		'trackingCode': value.trackingCode,
		'labelError': value.labelError,
		'createdAt': value.createdAt,
	};
}
