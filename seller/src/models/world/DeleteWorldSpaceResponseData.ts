export interface DeleteWorldSpaceResponseData {
	closed: boolean;
}
export function DeleteWorldSpaceResponseDataFromJSON(json: any): DeleteWorldSpaceResponseData {
	return DeleteWorldSpaceResponseDataFromJSONTyped(json, false);
}
export function DeleteWorldSpaceResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteWorldSpaceResponseData {
	if (json == null) return json;
	return {
		'closed': json['closed'],
	};
}
export function DeleteWorldSpaceResponseDataToJSON(value?: DeleteWorldSpaceResponseData | null): any {
	if (value == null) return value;
	return {
		'closed': value.closed,
	};
}
