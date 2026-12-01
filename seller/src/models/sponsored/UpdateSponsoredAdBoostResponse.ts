import { UpdateSponsoredAdBoostResponseData, UpdateSponsoredAdBoostResponseDataFromJSON, UpdateSponsoredAdBoostResponseDataToJSON } from './UpdateSponsoredAdBoostResponseData.ts';
export interface UpdateSponsoredAdBoostResponse {
	data: UpdateSponsoredAdBoostResponseData;
}
export function UpdateSponsoredAdBoostResponseFromJSON(json: any): UpdateSponsoredAdBoostResponse {
	return UpdateSponsoredAdBoostResponseFromJSONTyped(json, false);
}
export function UpdateSponsoredAdBoostResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSponsoredAdBoostResponse {
	if (json == null) return json;
	return {
		'data': UpdateSponsoredAdBoostResponseDataFromJSON(json['data']),
	};
}
export function UpdateSponsoredAdBoostResponseToJSON(value?: UpdateSponsoredAdBoostResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateSponsoredAdBoostResponseDataToJSON(value.data),
	};
}
