export interface GetListingCsvColumnResponseDataPresets {
	id: string;
	name: string;
	columns: Array<{ [key: string]: any; }>;
}
export function GetListingCsvColumnResponseDataPresetsFromJSON(json: any): GetListingCsvColumnResponseDataPresets {
	return GetListingCsvColumnResponseDataPresetsFromJSONTyped(json, false);
}
export function GetListingCsvColumnResponseDataPresetsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetListingCsvColumnResponseDataPresets {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'columns': json['columns'],
	};
}
export function GetListingCsvColumnResponseDataPresetsToJSON(value?: GetListingCsvColumnResponseDataPresets | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'columns': value.columns,
	};
}
