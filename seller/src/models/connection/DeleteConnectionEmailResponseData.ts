export interface DeleteConnectionEmailResponseData {
	id: string;
	disconnected: boolean;
}
export function DeleteConnectionEmailResponseDataFromJSON(json: any): DeleteConnectionEmailResponseData {
	return DeleteConnectionEmailResponseDataFromJSONTyped(json, false);
}
export function DeleteConnectionEmailResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteConnectionEmailResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'disconnected': json['disconnected'],
	};
}
export function DeleteConnectionEmailResponseDataToJSON(value?: DeleteConnectionEmailResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'disconnected': value.disconnected,
	};
}
