import { GetListingCsvColumnResponseDataPresets, GetListingCsvColumnResponseDataPresetsFromJSON, GetListingCsvColumnResponseDataPresetsToJSON } from './GetListingCsvColumnResponseDataPresets.ts';
export interface UpdateListingCsvPresetResponseData {
	presets: Array<GetListingCsvColumnResponseDataPresets>;
}
export function UpdateListingCsvPresetResponseDataFromJSON(json: any): UpdateListingCsvPresetResponseData {
	return UpdateListingCsvPresetResponseDataFromJSONTyped(json, false);
}
export function UpdateListingCsvPresetResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateListingCsvPresetResponseData {
	if (json == null) return json;
	return {
		'presets': ((json['presets'] as Array<any>).map(GetListingCsvColumnResponseDataPresetsFromJSON)),
	};
}
export function UpdateListingCsvPresetResponseDataToJSON(value?: UpdateListingCsvPresetResponseData | null): any {
	if (value == null) return value;
	return {
		'presets': ((value.presets as Array<any>).map(GetListingCsvColumnResponseDataPresetsToJSON)),
	};
}
