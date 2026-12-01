import { exists } from '../../runtime.ts';
import { GetBuyerTogetherResponseData, GetBuyerTogetherResponseDataFromJSON, GetBuyerTogetherResponseDataToJSON } from './GetBuyerTogetherResponseData.ts';
export interface GetBuyerTogetherResponse {
	data?: GetBuyerTogetherResponseData | null;
}
export function GetBuyerTogetherResponseFromJSON(json: any): GetBuyerTogetherResponse {
	return GetBuyerTogetherResponseFromJSONTyped(json, false);
}
export function GetBuyerTogetherResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerTogetherResponse {
	if (json == null) return json;
	return {
		'data': !exists(json, 'data') ? undefined : GetBuyerTogetherResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerTogetherResponseToJSON(value?: GetBuyerTogetherResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerTogetherResponseDataToJSON(value.data),
	};
}
