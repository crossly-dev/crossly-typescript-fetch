export interface StatusResponse {
	status: string;
}
export function StatusResponseFromJSON(json: any): StatusResponse {
	return StatusResponseFromJSONTyped(json, false);
}
export function StatusResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): StatusResponse {
	if (json == null) return json;
	return {
		'status': json['status'],
	};
}
export function StatusResponseToJSON(value?: StatusResponse | null): any {
	if (value == null) return value;
	return {
		'status': value.status,
	};
}
