export interface CreateAiCopyResponse {
	variants: Array<string>;
	dropped: number;
}
export function CreateAiCopyResponseFromJSON(json: any): CreateAiCopyResponse {
	return CreateAiCopyResponseFromJSONTyped(json, false);
}
export function CreateAiCopyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiCopyResponse {
	if (json == null) return json;
	return {
		'variants': json['variants'],
		'dropped': json['dropped'],
	};
}
export function CreateAiCopyResponseToJSON(value?: CreateAiCopyResponse | null): any {
	if (value == null) return value;
	return {
		'variants': value.variants,
		'dropped': value.dropped,
	};
}
