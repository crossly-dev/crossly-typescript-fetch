export interface CreateProductFeedRequestSettingsRefresh {
	mode: string;
	everyHours?: any | null;
}
export function CreateProductFeedRequestSettingsRefreshFromJSON(json: any): CreateProductFeedRequestSettingsRefresh {
	return CreateProductFeedRequestSettingsRefreshFromJSONTyped(json, false);
}
export function CreateProductFeedRequestSettingsRefreshFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProductFeedRequestSettingsRefresh {
	if (json == null) return json;
	return {
		'mode': json['mode'],
		'everyHours': json['everyHours'] ?? undefined,
	};
}
export function CreateProductFeedRequestSettingsRefreshToJSON(value?: CreateProductFeedRequestSettingsRefresh | null): any {
	if (value == null) return value;
	return {
		'mode': value.mode,
		'everyHours': value.everyHours,
	};
}
