import { exists } from '../../runtime.ts';
import { GetBuyerImpactResponseData, GetBuyerImpactResponseDataFromJSON, GetBuyerImpactResponseDataToJSON } from './GetBuyerImpactResponseData.ts';
export interface GetBuyerImpactResponse {
	data?: GetBuyerImpactResponseData | null;
}
export function GetBuyerImpactResponseFromJSON(json: any): GetBuyerImpactResponse {
	return GetBuyerImpactResponseFromJSONTyped(json, false);
}
export function GetBuyerImpactResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerImpactResponse {
	if (json == null) return json;
	return {
		'data': !exists(json, 'data') ? undefined : GetBuyerImpactResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerImpactResponseToJSON(value?: GetBuyerImpactResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerImpactResponseDataToJSON(value.data),
	};
}
