export interface CreateAiEnhanceDescriptionResponse {
	enhancedDescription: string;
}
export function CreateAiEnhanceDescriptionResponseFromJSON(json: any): CreateAiEnhanceDescriptionResponse {
	return CreateAiEnhanceDescriptionResponseFromJSONTyped(json, false);
}
export function CreateAiEnhanceDescriptionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiEnhanceDescriptionResponse {
	if (json == null) return json;
	return {
		'enhancedDescription': json['enhancedDescription'],
	};
}
export function CreateAiEnhanceDescriptionResponseToJSON(value?: CreateAiEnhanceDescriptionResponse | null): any {
	if (value == null) return value;
	return {
		'enhancedDescription': value.enhancedDescription,
	};
}
