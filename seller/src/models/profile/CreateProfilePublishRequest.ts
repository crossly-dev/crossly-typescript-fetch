export interface CreateProfilePublishRequest {
	label?: string;
}
export function CreateProfilePublishRequestFromJSON(json: any): CreateProfilePublishRequest {
	return CreateProfilePublishRequestFromJSONTyped(json, false);
}
export function CreateProfilePublishRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProfilePublishRequest {
	if (json == null) return json;
	return {
		'label': json['label'] ?? undefined,
	};
}
export function CreateProfilePublishRequestToJSON(value?: CreateProfilePublishRequest | null): any {
	if (value == null) return value;
	return {
		'label': value.label,
	};
}
