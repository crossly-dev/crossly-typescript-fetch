export interface CreateMeTemplateRequestDimensions {
	lengthIn?: number | null;
	widthIn?: number | null;
	heightIn?: number | null;
}
export function CreateMeTemplateRequestDimensionsFromJSON(json: any): CreateMeTemplateRequestDimensions {
	return CreateMeTemplateRequestDimensionsFromJSONTyped(json, false);
}
export function CreateMeTemplateRequestDimensionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMeTemplateRequestDimensions {
	if (json == null) return json;
	return {
		'lengthIn': json['lengthIn'] ?? undefined,
		'widthIn': json['widthIn'] ?? undefined,
		'heightIn': json['heightIn'] ?? undefined,
	};
}
export function CreateMeTemplateRequestDimensionsToJSON(value?: CreateMeTemplateRequestDimensions | null): any {
	if (value == null) return value;
	return {
		'lengthIn': value.lengthIn,
		'widthIn': value.widthIn,
		'heightIn': value.heightIn,
	};
}
