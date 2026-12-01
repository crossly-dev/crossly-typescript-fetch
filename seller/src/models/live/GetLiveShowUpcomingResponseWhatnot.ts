export interface GetLiveShowUpcomingResponseWhatnot {
	available: boolean;
	reason?: string | null;
}
export function GetLiveShowUpcomingResponseWhatnotFromJSON(json: any): GetLiveShowUpcomingResponseWhatnot {
	return GetLiveShowUpcomingResponseWhatnotFromJSONTyped(json, false);
}
export function GetLiveShowUpcomingResponseWhatnotFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLiveShowUpcomingResponseWhatnot {
	if (json == null) return json;
	return {
		'available': json['available'],
		'reason': json['reason'] ?? undefined,
	};
}
export function GetLiveShowUpcomingResponseWhatnotToJSON(value?: GetLiveShowUpcomingResponseWhatnot | null): any {
	if (value == null) return value;
	return {
		'available': value.available,
		'reason': value.reason,
	};
}
