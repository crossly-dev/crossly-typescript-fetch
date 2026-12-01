export interface IdStatusResponse {
	id: string;
	status: string;
}
export function IdStatusResponseFromJSON(json: any): IdStatusResponse {
	return IdStatusResponseFromJSONTyped(json, false);
}
export function IdStatusResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): IdStatusResponse {
	if (json == null) return json;
	return {
		'id': json['id'],
		'status': json['status'],
	};
}
export function IdStatusResponseToJSON(value?: IdStatusResponse | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'status': value.status,
	};
}
