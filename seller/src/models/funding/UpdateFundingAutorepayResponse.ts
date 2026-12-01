import { UpdateFundingAutorepayResponseData, UpdateFundingAutorepayResponseDataFromJSON, UpdateFundingAutorepayResponseDataToJSON } from './UpdateFundingAutorepayResponseData.ts';
export interface UpdateFundingAutorepayResponse {
	data: UpdateFundingAutorepayResponseData;
}
export function UpdateFundingAutorepayResponseFromJSON(json: any): UpdateFundingAutorepayResponse {
	return UpdateFundingAutorepayResponseFromJSONTyped(json, false);
}
export function UpdateFundingAutorepayResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateFundingAutorepayResponse {
	if (json == null) return json;
	return {
		'data': UpdateFundingAutorepayResponseDataFromJSON(json['data']),
	};
}
export function UpdateFundingAutorepayResponseToJSON(value?: UpdateFundingAutorepayResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateFundingAutorepayResponseDataToJSON(value.data),
	};
}
