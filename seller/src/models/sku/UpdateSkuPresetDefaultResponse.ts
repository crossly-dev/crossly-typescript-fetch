import { ListSkuPresetsItem, ListSkuPresetsItemFromJSON, ListSkuPresetsItemToJSON } from './ListSkuPresetsItem.ts';
import { UpdateSkuPresetDefaultResponseAutoFill, UpdateSkuPresetDefaultResponseAutoFillFromJSON, UpdateSkuPresetDefaultResponseAutoFillToJSON } from './UpdateSkuPresetDefaultResponseAutoFill.ts';
export interface UpdateSkuPresetDefaultResponse {
	presets: Array<ListSkuPresetsItem>;
	defaultPresetId?: string | null;
	autoFill: UpdateSkuPresetDefaultResponseAutoFill;
}
export function UpdateSkuPresetDefaultResponseFromJSON(json: any): UpdateSkuPresetDefaultResponse {
	return UpdateSkuPresetDefaultResponseFromJSONTyped(json, false);
}
export function UpdateSkuPresetDefaultResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateSkuPresetDefaultResponse {
	if (json == null) return json;
	return {
		'presets': ((json['presets'] as Array<any>).map(ListSkuPresetsItemFromJSON)),
		'defaultPresetId': json['defaultPresetId'] ?? undefined,
		'autoFill': UpdateSkuPresetDefaultResponseAutoFillFromJSON(json['autoFill']),
	};
}
export function UpdateSkuPresetDefaultResponseToJSON(value?: UpdateSkuPresetDefaultResponse | null): any {
	if (value == null) return value;
	return {
		'presets': ((value.presets as Array<any>).map(ListSkuPresetsItemToJSON)),
		'defaultPresetId': value.defaultPresetId,
		'autoFill': UpdateSkuPresetDefaultResponseAutoFillToJSON(value.autoFill),
	};
}
