import { GetListingCsvColumnResponseData, GetListingCsvColumnResponseDataFromJSON, GetListingCsvColumnResponseDataToJSON } from './GetListingCsvColumnResponseData.ts';
export interface GetListingCsvColumnResponse {
	data: GetListingCsvColumnResponseData;
}
export function GetListingCsvColumnResponseFromJSON(json: any): GetListingCsvColumnResponse {
	return GetListingCsvColumnResponseFromJSONTyped(json, false);
}
export function GetListingCsvColumnResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingCsvColumnResponse {
	if (json == null) return json;
	return {
		'data': GetListingCsvColumnResponseDataFromJSON(json['data']),
	};
}
export function GetListingCsvColumnResponseToJSON(value?: GetListingCsvColumnResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetListingCsvColumnResponseDataToJSON(value.data),
	};
}
