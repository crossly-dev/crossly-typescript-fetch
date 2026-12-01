export interface GetInventoryResponsePlatformListingsPersonalization {
	enabled: boolean;
	prompt: string;
	required: boolean;
	maxLength: number;
}
export function GetInventoryResponsePlatformListingsPersonalizationFromJSON(json: any): GetInventoryResponsePlatformListingsPersonalization {
	return GetInventoryResponsePlatformListingsPersonalizationFromJSONTyped(json, false);
}
export function GetInventoryResponsePlatformListingsPersonalizationFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetInventoryResponsePlatformListingsPersonalization {
	if (json == null) return json;
	return {
		'enabled': json['enabled'],
		'prompt': json['prompt'],
		'required': json['required'],
		'maxLength': json['maxLength'],
	};
}
export function GetInventoryResponsePlatformListingsPersonalizationToJSON(value?: GetInventoryResponsePlatformListingsPersonalization | null): any {
	if (value == null) return value;
	return {
		'enabled': value.enabled,
		'prompt': value.prompt,
		'required': value.required,
		'maxLength': value.maxLength,
	};
}
