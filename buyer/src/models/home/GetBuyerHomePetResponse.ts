import { GetBuyerHomePetResponseData, GetBuyerHomePetResponseDataFromJSON, GetBuyerHomePetResponseDataToJSON } from './GetBuyerHomePetResponseData.ts';
export interface GetBuyerHomePetResponse {
	data: GetBuyerHomePetResponseData;
}
export function GetBuyerHomePetResponseFromJSON(json: any): GetBuyerHomePetResponse {
	return GetBuyerHomePetResponseFromJSONTyped(json, false);
}
export function GetBuyerHomePetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerHomePetResponse {
	if (json == null) return json;
	return {
		'data': GetBuyerHomePetResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerHomePetResponseToJSON(value?: GetBuyerHomePetResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerHomePetResponseDataToJSON(value.data),
	};
}
