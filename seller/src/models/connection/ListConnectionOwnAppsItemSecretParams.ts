export interface ListConnectionOwnAppsItemSecretParams {
	key: string;
	label: string;
	hint: string;
	saved: boolean;
}
export function ListConnectionOwnAppsItemSecretParamsFromJSON(json: any): ListConnectionOwnAppsItemSecretParams {
	return ListConnectionOwnAppsItemSecretParamsFromJSONTyped(json, false);
}
export function ListConnectionOwnAppsItemSecretParamsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListConnectionOwnAppsItemSecretParams {
	if (json == null) return json;
	return {
		'key': json['key'],
		'label': json['label'],
		'hint': json['hint'],
		'saved': json['saved'],
	};
}
export function ListConnectionOwnAppsItemSecretParamsToJSON(value?: ListConnectionOwnAppsItemSecretParams | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'label': value.label,
		'hint': value.hint,
		'saved': value.saved,
	};
}
