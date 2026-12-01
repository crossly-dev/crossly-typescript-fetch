export interface BodyRequest {
	body: string;
}
export function BodyRequestFromJSON(json: any): BodyRequest {
	return BodyRequestFromJSONTyped(json, false);
}
export function BodyRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): BodyRequest {
	if (json == null) return json;
	return {
		'body': json['body'],
	};
}
export function BodyRequestToJSON(value?: BodyRequest | null): any {
	if (value == null) return value;
	return {
		'body': value.body,
	};
}
