export interface GetAiProviderResponseProviders {
	id: string;
	label: string;
	supportsVision: boolean;
	supportsJsonMode: boolean;
	defaultTextModel: string;
	defaultVisionModel?: string | null;
	supportsImage: boolean;
	defaultImageModel?: string | null;
}
export function GetAiProviderResponseProvidersFromJSON(json: any): GetAiProviderResponseProviders {
	return GetAiProviderResponseProvidersFromJSONTyped(json, false);
}
export function GetAiProviderResponseProvidersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAiProviderResponseProviders {
	if (json == null) return json;
	return {
		'id': json['id'],
		'label': json['label'],
		'supportsVision': json['supportsVision'],
		'supportsJsonMode': json['supportsJsonMode'],
		'defaultTextModel': json['defaultTextModel'],
		'defaultVisionModel': json['defaultVisionModel'] ?? undefined,
		'supportsImage': json['supportsImage'],
		'defaultImageModel': json['defaultImageModel'] ?? undefined,
	};
}
export function GetAiProviderResponseProvidersToJSON(value?: GetAiProviderResponseProviders | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'label': value.label,
		'supportsVision': value.supportsVision,
		'supportsJsonMode': value.supportsJsonMode,
		'defaultTextModel': value.defaultTextModel,
		'defaultVisionModel': value.defaultVisionModel,
		'supportsImage': value.supportsImage,
		'defaultImageModel': value.defaultImageModel,
	};
}
