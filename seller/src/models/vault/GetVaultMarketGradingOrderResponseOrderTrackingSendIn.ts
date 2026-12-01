/** The box that carries the order's inventory cards into the vault. */
export interface GetVaultMarketGradingOrderResponseOrderTrackingSendIn {
	shipmentId: string;
	labelUrl?: string | null;
	trackingCode?: string | null;
	carrier?: string | null;
	labelError?: string | null;
}
export function GetVaultMarketGradingOrderResponseOrderTrackingSendInFromJSON(json: any): GetVaultMarketGradingOrderResponseOrderTrackingSendIn {
	return GetVaultMarketGradingOrderResponseOrderTrackingSendInFromJSONTyped(json, false);
}
export function GetVaultMarketGradingOrderResponseOrderTrackingSendInFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketGradingOrderResponseOrderTrackingSendIn {
	if (json == null) return json;
	return {
		'shipmentId': json['shipmentId'],
		'labelUrl': json['labelUrl'] ?? undefined,
		'trackingCode': json['trackingCode'] ?? undefined,
		'carrier': json['carrier'] ?? undefined,
		'labelError': json['labelError'] ?? undefined,
	};
}
export function GetVaultMarketGradingOrderResponseOrderTrackingSendInToJSON(value?: GetVaultMarketGradingOrderResponseOrderTrackingSendIn | null): any {
	if (value == null) return value;
	return {
		'shipmentId': value.shipmentId,
		'labelUrl': value.labelUrl,
		'trackingCode': value.trackingCode,
		'carrier': value.carrier,
		'labelError': value.labelError,
	};
}
