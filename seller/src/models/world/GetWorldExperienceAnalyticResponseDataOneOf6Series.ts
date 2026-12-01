export interface GetWorldExperienceAnalyticResponseDataOneOf6Series {
	hour: string;
	ccuPeak: number;
	servers: number;
	crashes: number;
	errors: number;
	tickP50?: number | null;
	tickP95?: number | null;
	cpuP95?: number | null;
	heapMb?: number | null;
	loadMs?: number | null;
}
export function GetWorldExperienceAnalyticResponseDataOneOf6SeriesFromJSON(json: any): GetWorldExperienceAnalyticResponseDataOneOf6Series {
	return GetWorldExperienceAnalyticResponseDataOneOf6SeriesFromJSONTyped(json, false);
}
export function GetWorldExperienceAnalyticResponseDataOneOf6SeriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAnalyticResponseDataOneOf6Series {
	if (json == null) return json;
	return {
		'hour': json['hour'],
		'ccuPeak': json['ccuPeak'],
		'servers': json['servers'],
		'crashes': json['crashes'],
		'errors': json['errors'],
		'tickP50': json['tickP50'] ?? undefined,
		'tickP95': json['tickP95'] ?? undefined,
		'cpuP95': json['cpuP95'] ?? undefined,
		'heapMb': json['heapMb'] ?? undefined,
		'loadMs': json['loadMs'] ?? undefined,
	};
}
export function GetWorldExperienceAnalyticResponseDataOneOf6SeriesToJSON(value?: GetWorldExperienceAnalyticResponseDataOneOf6Series | null): any {
	if (value == null) return value;
	return {
		'hour': value.hour,
		'ccuPeak': value.ccuPeak,
		'servers': value.servers,
		'crashes': value.crashes,
		'errors': value.errors,
		'tickP50': value.tickP50,
		'tickP95': value.tickP95,
		'cpuP95': value.cpuP95,
		'heapMb': value.heapMb,
		'loadMs': value.loadMs,
	};
}
