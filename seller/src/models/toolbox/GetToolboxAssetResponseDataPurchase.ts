export interface GetToolboxAssetResponseDataPurchase {
	id: string;
	status: string;
	paidAt?: string | null;
	refundableUntil?: string | null;
}
export function GetToolboxAssetResponseDataPurchaseFromJSON(json: any): GetToolboxAssetResponseDataPurchase {
	return GetToolboxAssetResponseDataPurchaseFromJSONTyped(json, false);
}
export function GetToolboxAssetResponseDataPurchaseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetToolboxAssetResponseDataPurchase {
	if (json == null) return json;
	return {
		'id': json['id'],
		'status': json['status'],
		'paidAt': json['paidAt'] ?? undefined,
		'refundableUntil': json['refundableUntil'] ?? undefined,
	};
}
export function GetToolboxAssetResponseDataPurchaseToJSON(value?: GetToolboxAssetResponseDataPurchase | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'status': value.status,
		'paidAt': value.paidAt,
		'refundableUntil': value.refundableUntil,
	};
}
