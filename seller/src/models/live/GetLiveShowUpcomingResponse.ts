import { exists } from '../../runtime.ts';
import { GetLiveShowUpcomingResponseData, GetLiveShowUpcomingResponseDataFromJSON, GetLiveShowUpcomingResponseDataToJSON } from './GetLiveShowUpcomingResponseData.ts';
import { GetLiveShowUpcomingResponseWhatnot, GetLiveShowUpcomingResponseWhatnotFromJSON, GetLiveShowUpcomingResponseWhatnotToJSON } from './GetLiveShowUpcomingResponseWhatnot.ts';
export interface GetLiveShowUpcomingResponse {
	whatnot?: GetLiveShowUpcomingResponseWhatnot | null;
	data: Array<GetLiveShowUpcomingResponseData>;
}
export function GetLiveShowUpcomingResponseFromJSON(json: any): GetLiveShowUpcomingResponse {
	return GetLiveShowUpcomingResponseFromJSONTyped(json, false);
}
export function GetLiveShowUpcomingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLiveShowUpcomingResponse {
	if (json == null) return json;
	return {
		'whatnot': !exists(json, 'whatnot') ? undefined : GetLiveShowUpcomingResponseWhatnotFromJSON(json['whatnot']),
		'data': ((json['data'] as Array<any>).map(GetLiveShowUpcomingResponseDataFromJSON)),
	};
}
export function GetLiveShowUpcomingResponseToJSON(value?: GetLiveShowUpcomingResponse | null): any {
	if (value == null) return value;
	return {
		'whatnot': GetLiveShowUpcomingResponseWhatnotToJSON(value.whatnot),
		'data': ((value.data as Array<any>).map(GetLiveShowUpcomingResponseDataToJSON)),
	};
}
