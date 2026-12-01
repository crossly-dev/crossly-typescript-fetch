export interface CreateBuyerScanSessionResponse {
	id: string;
	device: string;
	label?: string | null;
	startedAt: string;
	captureCount: number;
}
export function CreateBuyerScanSessionResponseFromJSON(json: any): CreateBuyerScanSessionResponse {
	return CreateBuyerScanSessionResponseFromJSONTyped(json, false);
}
export function CreateBuyerScanSessionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerScanSessionResponse {
	if (json == null) return json;
	return {
		'id': json['id'],
		'device': json['device'],
		'label': json['label'] ?? undefined,
		'startedAt': json['startedAt'],
		'captureCount': json['captureCount'],
	};
}
export function CreateBuyerScanSessionResponseToJSON(value?: CreateBuyerScanSessionResponse | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'device': value.device,
		'label': value.label,
		'startedAt': value.startedAt,
		'captureCount': value.captureCount,
	};
}
