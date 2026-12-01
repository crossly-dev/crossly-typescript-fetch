export interface CreateSkuPresetPreviewResponse {
	sku?: string | null;
	template: string;
	presetId?: string | null;
	sample: boolean;
}
export function CreateSkuPresetPreviewResponseFromJSON(json: any): CreateSkuPresetPreviewResponse {
	return CreateSkuPresetPreviewResponseFromJSONTyped(json, false);
}
export function CreateSkuPresetPreviewResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSkuPresetPreviewResponse {
	if (json == null) return json;
	return {
		'sku': json['sku'] ?? undefined,
		'template': json['template'],
		'presetId': json['presetId'] ?? undefined,
		'sample': json['sample'],
	};
}
export function CreateSkuPresetPreviewResponseToJSON(value?: CreateSkuPresetPreviewResponse | null): any {
	if (value == null) return value;
	return {
		'sku': value.sku,
		'template': value.template,
		'presetId': value.presetId,
		'sample': value.sample,
	};
}
