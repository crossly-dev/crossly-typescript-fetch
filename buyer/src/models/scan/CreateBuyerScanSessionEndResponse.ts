export interface CreateBuyerScanSessionEndResponse {
	id: string;
	device: string;
	label?: string | null;
	startedAt: string;
	endedAt?: string | null;
	captureCount: number;
}
export function CreateBuyerScanSessionEndResponseFromJSON(json: any): CreateBuyerScanSessionEndResponse {
	return CreateBuyerScanSessionEndResponseFromJSONTyped(json, false);
}
export function CreateBuyerScanSessionEndResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerScanSessionEndResponse {
	if (json == null) return json;
	return {
		'id': json['id'],
		'device': json['device'],
		'label': json['label'] ?? undefined,
		'startedAt': json['startedAt'],
		'endedAt': json['endedAt'] ?? undefined,
		'captureCount': json['captureCount'],
	};
}
export function CreateBuyerScanSessionEndResponseToJSON(value?: CreateBuyerScanSessionEndResponse | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'device': value.device,
		'label': value.label,
		'startedAt': value.startedAt,
		'endedAt': value.endedAt,
		'captureCount': value.captureCount,
	};
}
