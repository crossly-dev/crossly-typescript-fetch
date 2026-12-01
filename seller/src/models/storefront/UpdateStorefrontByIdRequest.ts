export interface UpdateStorefrontByIdRequest {
	name: string;
}
export function UpdateStorefrontByIdRequestFromJSON(json: any): UpdateStorefrontByIdRequest {
	return UpdateStorefrontByIdRequestFromJSONTyped(json, false);
}
export function UpdateStorefrontByIdRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontByIdRequest {
	if (json == null) return json;
	return {
		'name': json['name'],
	};
}
export function UpdateStorefrontByIdRequestToJSON(value?: UpdateStorefrontByIdRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
	};
}
