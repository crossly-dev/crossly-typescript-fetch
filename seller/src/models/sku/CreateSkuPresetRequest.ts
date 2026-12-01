export interface CreateSkuPresetRequest {
	name: string;
	template: string;
	/** Make it the store's default (auto-fills new listings). */
	isDefault?: boolean;
}
export function CreateSkuPresetRequestFromJSON(json: any): CreateSkuPresetRequest {
	return CreateSkuPresetRequestFromJSONTyped(json, false);
}
export function CreateSkuPresetRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSkuPresetRequest {
	if (json == null) return json;
	return {
		'name': json['name'],
		'template': json['template'],
		'isDefault': json['isDefault'] ?? undefined,
	};
}
export function CreateSkuPresetRequestToJSON(value?: CreateSkuPresetRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'template': value.template,
		'isDefault': value.isDefault,
	};
}
