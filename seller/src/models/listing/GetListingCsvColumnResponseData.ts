import { GetListingCsvColumnResponseDataColumns, GetListingCsvColumnResponseDataColumnsFromJSON, GetListingCsvColumnResponseDataColumnsToJSON } from './GetListingCsvColumnResponseDataColumns.ts';
import { GetListingCsvColumnResponseDataPresets, GetListingCsvColumnResponseDataPresetsFromJSON, GetListingCsvColumnResponseDataPresetsToJSON } from './GetListingCsvColumnResponseDataPresets.ts';
export interface GetListingCsvColumnResponseData {
	/** Every exportable column: the master ones, then each connected marketplace's four. */
	columns: Array<GetListingCsvColumnResponseDataColumns>;
	presets: Array<GetListingCsvColumnResponseDataPresets>;
}
export function GetListingCsvColumnResponseDataFromJSON(json: any): GetListingCsvColumnResponseData {
	return GetListingCsvColumnResponseDataFromJSONTyped(json, false);
}
export function GetListingCsvColumnResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingCsvColumnResponseData {
	if (json == null) return json;
	return {
		'columns': ((json['columns'] as Array<any>).map(GetListingCsvColumnResponseDataColumnsFromJSON)),
		'presets': ((json['presets'] as Array<any>).map(GetListingCsvColumnResponseDataPresetsFromJSON)),
	};
}
export function GetListingCsvColumnResponseDataToJSON(value?: GetListingCsvColumnResponseData | null): any {
	if (value == null) return value;
	return {
		'columns': ((value.columns as Array<any>).map(GetListingCsvColumnResponseDataColumnsToJSON)),
		'presets': ((value.presets as Array<any>).map(GetListingCsvColumnResponseDataPresetsToJSON)),
	};
}
