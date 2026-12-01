export interface UpdateAiKeyRequestCustomConfig {
	baseUrl: string;
	textModel: string;
	visionModel?: string | null;
	supportsVision?: boolean;
	supportsJsonMode?: boolean;
}
export function UpdateAiKeyRequestCustomConfigFromJSON(json: any): UpdateAiKeyRequestCustomConfig {
	return UpdateAiKeyRequestCustomConfigFromJSONTyped(json, false);
}
export function UpdateAiKeyRequestCustomConfigFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateAiKeyRequestCustomConfig {
	if (json == null) return json;
	return {
		'baseUrl': json['baseUrl'],
		'textModel': json['textModel'],
		'visionModel': json['visionModel'] ?? undefined,
		'supportsVision': json['supportsVision'] ?? undefined,
		'supportsJsonMode': json['supportsJsonMode'] ?? undefined,
	};
}
export function UpdateAiKeyRequestCustomConfigToJSON(value?: UpdateAiKeyRequestCustomConfig | null): any {
	if (value == null) return value;
	return {
		'baseUrl': value.baseUrl,
		'textModel': value.textModel,
		'visionModel': value.visionModel,
		'supportsVision': value.supportsVision,
		'supportsJsonMode': value.supportsJsonMode,
	};
}
