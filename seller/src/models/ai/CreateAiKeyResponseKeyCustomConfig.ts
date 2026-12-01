export interface CreateAiKeyResponseKeyCustomConfig {
	baseUrl: string;
	textModel: string;
	visionModel?: string | null;
	supportsVision: boolean;
	supportsJsonMode: boolean;
}
export function CreateAiKeyResponseKeyCustomConfigFromJSON(json: any): CreateAiKeyResponseKeyCustomConfig {
	return CreateAiKeyResponseKeyCustomConfigFromJSONTyped(json, false);
}
export function CreateAiKeyResponseKeyCustomConfigFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiKeyResponseKeyCustomConfig {
	if (json == null) return json;
	return {
		'baseUrl': json['baseUrl'],
		'textModel': json['textModel'],
		'visionModel': json['visionModel'] ?? undefined,
		'supportsVision': json['supportsVision'],
		'supportsJsonMode': json['supportsJsonMode'],
	};
}
export function CreateAiKeyResponseKeyCustomConfigToJSON(value?: CreateAiKeyResponseKeyCustomConfig | null): any {
	if (value == null) return value;
	return {
		'baseUrl': value.baseUrl,
		'textModel': value.textModel,
		'visionModel': value.visionModel,
		'supportsVision': value.supportsVision,
		'supportsJsonMode': value.supportsJsonMode,
	};
}
