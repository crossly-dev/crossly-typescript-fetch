export interface CreateBrandingDropControlRequest {
	endsAt?: string;
}
export function CreateBrandingDropControlRequestFromJSON(json: any): CreateBrandingDropControlRequest {
	return CreateBrandingDropControlRequestFromJSONTyped(json, false);
}
export function CreateBrandingDropControlRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBrandingDropControlRequest {
	if (json == null) return json;
	return {
		'endsAt': json['endsAt'] ?? undefined,
	};
}
export function CreateBrandingDropControlRequestToJSON(value?: CreateBrandingDropControlRequest | null): any {
	if (value == null) return value;
	return {
		'endsAt': value.endsAt,
	};
}
