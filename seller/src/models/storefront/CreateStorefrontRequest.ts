export interface CreateStorefrontRequest {
	name: string;
	slug?: string;
	currency?: string;
}
export function CreateStorefrontRequestFromJSON(json: any): CreateStorefrontRequest {
	return CreateStorefrontRequestFromJSONTyped(json, false);
}
export function CreateStorefrontRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontRequest {
	if (json == null) return json;
	return {
		'name': json['name'],
		'slug': json['slug'] ?? undefined,
		'currency': json['currency'] ?? undefined,
	};
}
export function CreateStorefrontRequestToJSON(value?: CreateStorefrontRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'slug': value.slug,
		'currency': value.currency,
	};
}
