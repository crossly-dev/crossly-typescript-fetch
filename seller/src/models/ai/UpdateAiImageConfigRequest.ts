export interface UpdateAiImageConfigRequest {
	/** null = automatic (main provider if image-capable, else the first image provider with a key). */
	provider: UpdateAiImageConfigRequestProviderEnum;
	/** null = the provider's default image model. */
	model?: string | null;
}
export enum UpdateAiImageConfigRequestProviderEnum {
	Openai = 'openai',
	Google = 'google',
	Xai = 'xai',
	Together = 'together'
}
export function UpdateAiImageConfigRequestFromJSON(json: any): UpdateAiImageConfigRequest {
	return UpdateAiImageConfigRequestFromJSONTyped(json, false);
}
export function UpdateAiImageConfigRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateAiImageConfigRequest {
	if (json == null) return json;
	return {
		'provider': json['provider'],
		'model': json['model'] ?? undefined,
	};
}
export function UpdateAiImageConfigRequestToJSON(value?: UpdateAiImageConfigRequest | null): any {
	if (value == null) return value;
	return {
		'provider': value.provider,
		'model': value.model,
	};
}
