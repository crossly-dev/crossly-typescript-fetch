export interface GetStoreSettingExportResponseFamiliesCurrency {
	body?: { [key: string]: any; } | null;
	shared?: boolean | null;
}
export function GetStoreSettingExportResponseFamiliesCurrencyFromJSON(json: any): GetStoreSettingExportResponseFamiliesCurrency {
	return GetStoreSettingExportResponseFamiliesCurrencyFromJSONTyped(json, false);
}
export function GetStoreSettingExportResponseFamiliesCurrencyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStoreSettingExportResponseFamiliesCurrency {
	if (json == null) return json;
	return {
		'body': json['body'] ?? undefined,
		'shared': json['shared'] ?? undefined,
	};
}
export function GetStoreSettingExportResponseFamiliesCurrencyToJSON(value?: GetStoreSettingExportResponseFamiliesCurrency | null): any {
	if (value == null) return value;
	return {
		'body': value.body,
		'shared': value.shared,
	};
}
