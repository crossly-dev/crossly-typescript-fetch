export interface DeleteDropResponse {
	cancelled: boolean;
}
export function DeleteDropResponseFromJSON(json: any): DeleteDropResponse {
	return DeleteDropResponseFromJSONTyped(json, false);
}
export function DeleteDropResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeleteDropResponse {
	if (json == null) return json;
	return {
		'cancelled': json['cancelled'],
	};
}
export function DeleteDropResponseToJSON(value?: DeleteDropResponse | null): any {
	if (value == null) return value;
	return {
		'cancelled': value.cancelled,
	};
}
