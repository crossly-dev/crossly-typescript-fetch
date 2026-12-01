export interface CreateMeTemplateRenderRequest {
	context?: { [key: string]: any; };
	/** 0 = the base title; 1..n index into the stashed A/B variants. */
	variantIndex?: number;
}
export function CreateMeTemplateRenderRequestFromJSON(json: any): CreateMeTemplateRenderRequest {
	return CreateMeTemplateRenderRequestFromJSONTyped(json, false);
}
export function CreateMeTemplateRenderRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMeTemplateRenderRequest {
	if (json == null) return json;
	return {
		'context': json['context'] ?? undefined,
		'variantIndex': json['variantIndex'] ?? undefined,
	};
}
export function CreateMeTemplateRenderRequestToJSON(value?: CreateMeTemplateRenderRequest | null): any {
	if (value == null) return value;
	return {
		'context': value.context,
		'variantIndex': value.variantIndex,
	};
}
