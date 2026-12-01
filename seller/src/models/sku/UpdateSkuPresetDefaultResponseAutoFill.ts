/** The template new listings in this store auto-fill from right now, and where it comes from. */
export interface UpdateSkuPresetDefaultResponseAutoFill {
	template?: string | null;
	source: UpdateSkuPresetDefaultResponseAutoFillSourceEnum;
}
export enum UpdateSkuPresetDefaultResponseAutoFillSourceEnum {
	Legacy = 'legacy',
	None = 'none',
	Preset = 'preset'
}
export function UpdateSkuPresetDefaultResponseAutoFillFromJSON(json: any): UpdateSkuPresetDefaultResponseAutoFill {
	return UpdateSkuPresetDefaultResponseAutoFillFromJSONTyped(json, false);
}
export function UpdateSkuPresetDefaultResponseAutoFillFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSkuPresetDefaultResponseAutoFill {
	if (json == null) return json;
	return {
		'template': json['template'] ?? undefined,
		'source': json['source'],
	};
}
export function UpdateSkuPresetDefaultResponseAutoFillToJSON(value?: UpdateSkuPresetDefaultResponseAutoFill | null): any {
	if (value == null) return value;
	return {
		'template': value.template,
		'source': value.source,
	};
}
