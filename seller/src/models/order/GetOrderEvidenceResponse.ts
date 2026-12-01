import { GetOrderEvidenceResponseData, GetOrderEvidenceResponseDataFromJSON, GetOrderEvidenceResponseDataToJSON } from './GetOrderEvidenceResponseData.ts';
export interface GetOrderEvidenceResponse {
	data: GetOrderEvidenceResponseData;
}
export function GetOrderEvidenceResponseFromJSON(json: any): GetOrderEvidenceResponse {
	return GetOrderEvidenceResponseFromJSONTyped(json, false);
}
export function GetOrderEvidenceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetOrderEvidenceResponse {
	if (json == null) return json;
	return {
		'data': GetOrderEvidenceResponseDataFromJSON(json['data']),
	};
}
export function GetOrderEvidenceResponseToJSON(value?: GetOrderEvidenceResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetOrderEvidenceResponseDataToJSON(value.data),
	};
}
