export interface SuccessResponse {
	success: boolean;
}
export function SuccessResponseFromJSON(json: any): SuccessResponse {
	return SuccessResponseFromJSONTyped(json, false);
}
export function SuccessResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): SuccessResponse {
	if (json == null) return json;
	return {
		'success': json['success'],
	};
}
export function SuccessResponseToJSON(value?: SuccessResponse | null): any {
	if (value == null) return value;
	return {
		'success': value.success,
	};
}
