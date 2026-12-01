import { GetFundingOfferResponseData, GetFundingOfferResponseDataFromJSON, GetFundingOfferResponseDataToJSON } from './GetFundingOfferResponseData.ts';
export interface GetFundingOfferResponse {
	data: GetFundingOfferResponseData;
}
export function GetFundingOfferResponseFromJSON(json: any): GetFundingOfferResponse {
	return GetFundingOfferResponseFromJSONTyped(json, false);
}
export function GetFundingOfferResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingOfferResponse {
	if (json == null) return json;
	return {
		'data': GetFundingOfferResponseDataFromJSON(json['data']),
	};
}
export function GetFundingOfferResponseToJSON(value?: GetFundingOfferResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetFundingOfferResponseDataToJSON(value.data),
	};
}
