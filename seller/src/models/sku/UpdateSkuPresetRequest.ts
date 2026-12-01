export interface UpdateSkuPresetRequest {
	name?: string;
	template?: string;
	isDefault?: boolean;
}
export function UpdateSkuPresetRequestFromJSON(json: any): UpdateSkuPresetRequest {
	return UpdateSkuPresetRequestFromJSONTyped(json, false);
}
export function UpdateSkuPresetRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSkuPresetRequest {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'template': json['template'] ?? undefined,
		'isDefault': json['isDefault'] ?? undefined,
	};
}
export function UpdateSkuPresetRequestToJSON(value?: UpdateSkuPresetRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'template': value.template,
		'isDefault': value.isDefault,
	};
}
