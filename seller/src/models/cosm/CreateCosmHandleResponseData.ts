export interface CreateCosmHandleResponseData {
	handle: string;
	burnedBaseUnits: string;
}
export function CreateCosmHandleResponseDataFromJSON(json: any): CreateCosmHandleResponseData {
	return CreateCosmHandleResponseDataFromJSONTyped(json, false);
}
export function CreateCosmHandleResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmHandleResponseData {
	if (json == null) return json;
	return {
		'handle': json['handle'],
		'burnedBaseUnits': json['burnedBaseUnits'],
	};
}
export function CreateCosmHandleResponseDataToJSON(value?: CreateCosmHandleResponseData | null): any {
	if (value == null) return value;
	return {
		'handle': value.handle,
		'burnedBaseUnits': value.burnedBaseUnits,
	};
}
