import { UpdateListingCsvPresetResponseData, UpdateListingCsvPresetResponseDataFromJSON, UpdateListingCsvPresetResponseDataToJSON } from './UpdateListingCsvPresetResponseData.ts';
export interface UpdateListingCsvPresetResponse {
	data: UpdateListingCsvPresetResponseData;
}
export function UpdateListingCsvPresetResponseFromJSON(json: any): UpdateListingCsvPresetResponse {
	return UpdateListingCsvPresetResponseFromJSONTyped(json, false);
}
export function UpdateListingCsvPresetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateListingCsvPresetResponse {
	if (json == null) return json;
	return {
		'data': UpdateListingCsvPresetResponseDataFromJSON(json['data']),
	};
}
export function UpdateListingCsvPresetResponseToJSON(value?: UpdateListingCsvPresetResponse | null): any {
	if (value == null) return value;
	return {
		'data': UpdateListingCsvPresetResponseDataToJSON(value.data),
	};
}
