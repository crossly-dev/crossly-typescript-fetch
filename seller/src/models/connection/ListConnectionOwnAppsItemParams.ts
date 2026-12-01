export interface ListConnectionOwnAppsItemParams {
	key: string;
	label: string;
	hint: string;
	saved?: string | null;
}
export function ListConnectionOwnAppsItemParamsFromJSON(json: any): ListConnectionOwnAppsItemParams {
	return ListConnectionOwnAppsItemParamsFromJSONTyped(json, false);
}
export function ListConnectionOwnAppsItemParamsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListConnectionOwnAppsItemParams {
	if (json == null) return json;
	return {
		'key': json['key'],
		'label': json['label'],
		'hint': json['hint'],
		'saved': json['saved'] ?? undefined,
	};
}
export function ListConnectionOwnAppsItemParamsToJSON(value?: ListConnectionOwnAppsItemParams | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'label': value.label,
		'hint': value.hint,
		'saved': value.saved,
	};
}
