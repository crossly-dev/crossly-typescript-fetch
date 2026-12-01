export interface ListBuyerScanSessionsItem {
	id: string;
	device: string;
	label?: string | null;
	startedAt: string;
	endedAt?: string | null;
	captureCount: number;
	live: boolean;
}
export function ListBuyerScanSessionsItemFromJSON(json: any): ListBuyerScanSessionsItem {
	return ListBuyerScanSessionsItemFromJSONTyped(json, false);
}
export function ListBuyerScanSessionsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerScanSessionsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'device': json['device'],
		'label': json['label'] ?? undefined,
		'startedAt': json['startedAt'],
		'endedAt': json['endedAt'] ?? undefined,
		'captureCount': json['captureCount'],
		'live': json['live'],
	};
}
export function ListBuyerScanSessionsItemToJSON(value?: ListBuyerScanSessionsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'device': value.device,
		'label': value.label,
		'startedAt': value.startedAt,
		'endedAt': value.endedAt,
		'captureCount': value.captureCount,
		'live': value.live,
	};
}
