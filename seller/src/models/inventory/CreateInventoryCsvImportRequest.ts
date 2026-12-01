export interface CreateInventoryCsvImportRequest {
	csv: string;
	dryRun?: boolean;
}
export function CreateInventoryCsvImportRequestFromJSON(json: any): CreateInventoryCsvImportRequest {
	return CreateInventoryCsvImportRequestFromJSONTyped(json, false);
}
export function CreateInventoryCsvImportRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInventoryCsvImportRequest {
	if (json == null) return json;
	return {
		'csv': json['csv'],
		'dryRun': json['dryRun'] ?? undefined,
	};
}
export function CreateInventoryCsvImportRequestToJSON(value?: CreateInventoryCsvImportRequest | null): any {
	if (value == null) return value;
	return {
		'csv': value.csv,
		'dryRun': value.dryRun,
	};
}
