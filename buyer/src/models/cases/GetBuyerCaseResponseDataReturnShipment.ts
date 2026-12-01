export interface GetBuyerCaseResponseDataReturnShipment {
	trackingCode: string;
	carrier?: string | null;
	trackingUrl?: string | null;
	labelUrl?: string | null;
	status?: string | null;
	statusDetail?: string | null;
	updatedAt?: string | null;
	deliveredAt?: string | null;
}
export function GetBuyerCaseResponseDataReturnShipmentFromJSON(json: any): GetBuyerCaseResponseDataReturnShipment {
	return GetBuyerCaseResponseDataReturnShipmentFromJSONTyped(json, false);
}
export function GetBuyerCaseResponseDataReturnShipmentFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCaseResponseDataReturnShipment {
	if (json == null) return json;
	return {
		'trackingCode': json['trackingCode'],
		'carrier': json['carrier'] ?? undefined,
		'trackingUrl': json['trackingUrl'] ?? undefined,
		'labelUrl': json['labelUrl'] ?? undefined,
		'status': json['status'] ?? undefined,
		'statusDetail': json['statusDetail'] ?? undefined,
		'updatedAt': json['updatedAt'] ?? undefined,
		'deliveredAt': json['deliveredAt'] ?? undefined,
	};
}
export function GetBuyerCaseResponseDataReturnShipmentToJSON(value?: GetBuyerCaseResponseDataReturnShipment | null): any {
	if (value == null) return value;
	return {
		'trackingCode': value.trackingCode,
		'carrier': value.carrier,
		'trackingUrl': value.trackingUrl,
		'labelUrl': value.labelUrl,
		'status': value.status,
		'statusDetail': value.statusDetail,
		'updatedAt': value.updatedAt,
		'deliveredAt': value.deliveredAt,
	};
}
