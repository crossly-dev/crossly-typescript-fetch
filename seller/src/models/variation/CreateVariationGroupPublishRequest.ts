export interface CreateVariationGroupPublishRequest {
	platforms: Array<string>;
	accountSlot?: number;
}
export function CreateVariationGroupPublishRequestFromJSON(json: any): CreateVariationGroupPublishRequest {
	return CreateVariationGroupPublishRequestFromJSONTyped(json, false);
}
export function CreateVariationGroupPublishRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVariationGroupPublishRequest {
	if (json == null) return json;
	return {
		'platforms': json['platforms'],
		'accountSlot': json['accountSlot'] ?? undefined,
	};
}
export function CreateVariationGroupPublishRequestToJSON(value?: CreateVariationGroupPublishRequest | null): any {
	if (value == null) return value;
	return {
		'platforms': value.platforms,
		'accountSlot': value.accountSlot,
	};
}
