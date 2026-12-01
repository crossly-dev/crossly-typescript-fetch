import { GetPayoutGrossForNetResponseData, GetPayoutGrossForNetResponseDataFromJSON, GetPayoutGrossForNetResponseDataToJSON } from './GetPayoutGrossForNetResponseData.ts';
export interface GetPayoutGrossForNetResponse {
	data: GetPayoutGrossForNetResponseData;
}
export function GetPayoutGrossForNetResponseFromJSON(json: any): GetPayoutGrossForNetResponse {
	return GetPayoutGrossForNetResponseFromJSONTyped(json, false);
}
export function GetPayoutGrossForNetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPayoutGrossForNetResponse {
	if (json == null) return json;
	return {
		'data': GetPayoutGrossForNetResponseDataFromJSON(json['data']),
	};
}
export function GetPayoutGrossForNetResponseToJSON(value?: GetPayoutGrossForNetResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetPayoutGrossForNetResponseDataToJSON(value.data),
	};
}
