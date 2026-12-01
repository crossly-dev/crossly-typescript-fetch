export interface DeleteCosmPegResponseData {
	disabled: boolean;
}
export function DeleteCosmPegResponseDataFromJSON(json: any): DeleteCosmPegResponseData {
	return DeleteCosmPegResponseDataFromJSONTyped(json, false);
}
export function DeleteCosmPegResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteCosmPegResponseData {
	if (json == null) return json;
	return {
		'disabled': json['disabled'],
	};
}
export function DeleteCosmPegResponseDataToJSON(value?: DeleteCosmPegResponseData | null): any {
	if (value == null) return value;
	return {
		'disabled': value.disabled,
	};
}
