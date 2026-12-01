import { UpdateBuyerHomePetActiveResponseData, UpdateBuyerHomePetActiveResponseDataFromJSON, UpdateBuyerHomePetActiveResponseDataToJSON } from './UpdateBuyerHomePetActiveResponseData.ts';
export interface UpdateBuyerHomePetActiveResponse {
	data: UpdateBuyerHomePetActiveResponseData;
}
export function UpdateBuyerHomePetActiveResponseFromJSON(json: any): UpdateBuyerHomePetActiveResponse {
	return UpdateBuyerHomePetActiveResponseFromJSONTyped(json, false);
}
export function UpdateBuyerHomePetActiveResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerHomePetActiveResponse {
	if (json == null) return json;
	return {
		'data': UpdateBuyerHomePetActiveResponseDataFromJSON(json['data']),
	};
}
export function UpdateBuyerHomePetActiveResponseToJSON(value?: UpdateBuyerHomePetActiveResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateBuyerHomePetActiveResponseDataToJSON(value.data),
	};
}
