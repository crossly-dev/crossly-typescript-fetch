export interface CreateAiCategorizeRequest {
	imageUrl: string;
}
export function CreateAiCategorizeRequestFromJSON(json: any): CreateAiCategorizeRequest {
	return CreateAiCategorizeRequestFromJSONTyped(json, false);
}
export function CreateAiCategorizeRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiCategorizeRequest {
	if (json == null) return json;
	return {
		'imageUrl': json['imageUrl'],
	};
}
export function CreateAiCategorizeRequestToJSON(value?: CreateAiCategorizeRequest | null): any {
	if (value == null) return value;
	return {
		'imageUrl': value.imageUrl,
	};
}
