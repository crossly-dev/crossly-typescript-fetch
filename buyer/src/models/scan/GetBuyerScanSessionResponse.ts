import { GetBuyerScanSessionResponseCaptures, GetBuyerScanSessionResponseCapturesFromJSON, GetBuyerScanSessionResponseCapturesToJSON } from './GetBuyerScanSessionResponseCaptures.ts';
export interface GetBuyerScanSessionResponse {
	id: string;
	device: string;
	label?: string | null;
	startedAt: string;
	endedAt?: string | null;
	live: boolean;
	captureCount: number;
	/** Sum of measured savings. Unmeasured captures contribute 0, not null. */
	savedCents: number;
	captures: Array<GetBuyerScanSessionResponseCaptures>;
}
export function GetBuyerScanSessionResponseFromJSON(json: any): GetBuyerScanSessionResponse {
	return GetBuyerScanSessionResponseFromJSONTyped(json, false);
}
export function GetBuyerScanSessionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerScanSessionResponse {
	if (json == null) return json;
	return {
		'id': json['id'],
		'device': json['device'],
		'label': json['label'] ?? undefined,
		'startedAt': json['startedAt'],
		'endedAt': json['endedAt'] ?? undefined,
		'live': json['live'],
		'captureCount': json['captureCount'],
		'savedCents': json['savedCents'],
		'captures': ((json['captures'] as Array<any>).map(GetBuyerScanSessionResponseCapturesFromJSON)),
	};
}
export function GetBuyerScanSessionResponseToJSON(value?: GetBuyerScanSessionResponse | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'device': value.device,
		'label': value.label,
		'startedAt': value.startedAt,
		'endedAt': value.endedAt,
		'live': value.live,
		'captureCount': value.captureCount,
		'savedCents': value.savedCents,
		'captures': ((value.captures as Array<any>).map(GetBuyerScanSessionResponseCapturesToJSON)),
	};
}
