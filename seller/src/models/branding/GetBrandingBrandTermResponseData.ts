import { GetBrandingBrandTermResponseDataCurrent, GetBrandingBrandTermResponseDataCurrentFromJSON, GetBrandingBrandTermResponseDataCurrentToJSON } from './GetBrandingBrandTermResponseDataCurrent.ts';
import { GetBrandingBrandTermResponseDataHistory, GetBrandingBrandTermResponseDataHistoryFromJSON, GetBrandingBrandTermResponseDataHistoryToJSON } from './GetBrandingBrandTermResponseDataHistory.ts';
import { GetBrandingBrandTermResponseDataUsage, GetBrandingBrandTermResponseDataUsageFromJSON, GetBrandingBrandTermResponseDataUsageToJSON } from './GetBrandingBrandTermResponseDataUsage.ts';
export interface GetBrandingBrandTermResponseData {
	current: GetBrandingBrandTermResponseDataCurrent;
	usage: GetBrandingBrandTermResponseDataUsage;
	history: Array<GetBrandingBrandTermResponseDataHistory>;
}
export function GetBrandingBrandTermResponseDataFromJSON(json: any): GetBrandingBrandTermResponseData {
	return GetBrandingBrandTermResponseDataFromJSONTyped(json, false);
}
export function GetBrandingBrandTermResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBrandingBrandTermResponseData {
	if (json == null) return json;
	return {
		'current': GetBrandingBrandTermResponseDataCurrentFromJSON(json['current']),
		'usage': GetBrandingBrandTermResponseDataUsageFromJSON(json['usage']),
		'history': ((json['history'] as Array<any>).map(GetBrandingBrandTermResponseDataHistoryFromJSON)),
	};
}
export function GetBrandingBrandTermResponseDataToJSON(value?: GetBrandingBrandTermResponseData | null): any {
	if (value == null) return value;
	return {
		'current': GetBrandingBrandTermResponseDataCurrentToJSON(value.current),
		'usage': GetBrandingBrandTermResponseDataUsageToJSON(value.usage),
		'history': ((value.history as Array<any>).map(GetBrandingBrandTermResponseDataHistoryToJSON)),
	};
}
