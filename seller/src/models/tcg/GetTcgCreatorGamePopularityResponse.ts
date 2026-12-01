import { exists } from '../../runtime.ts';
import { GetTcgCreatorGamePopularityResponseData, GetTcgCreatorGamePopularityResponseDataFromJSON, GetTcgCreatorGamePopularityResponseDataToJSON } from './GetTcgCreatorGamePopularityResponseData.ts';
export interface GetTcgCreatorGamePopularityResponse {
	data?: GetTcgCreatorGamePopularityResponseData | null;
}
export function GetTcgCreatorGamePopularityResponseFromJSON(json: any): GetTcgCreatorGamePopularityResponse {
	return GetTcgCreatorGamePopularityResponseFromJSONTyped(json, false);
}
export function GetTcgCreatorGamePopularityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgCreatorGamePopularityResponse {
	if (json == null) return json;
	return {
		'data': !exists(json, 'data') ? undefined : GetTcgCreatorGamePopularityResponseDataFromJSON(json['data']),
	};
}
export function GetTcgCreatorGamePopularityResponseToJSON(value?: GetTcgCreatorGamePopularityResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetTcgCreatorGamePopularityResponseDataToJSON(value.data),
	};
}
