import { GetPolicyResponseShippingPresets, GetPolicyResponseShippingPresetsFromJSON, GetPolicyResponseShippingPresetsToJSON } from './GetPolicyResponseShippingPresets.ts';
export interface GetPolicyResponseShipping {
	defaultPresetId?: string | null;
	presets: Array<GetPolicyResponseShippingPresets>;
}
export function GetPolicyResponseShippingFromJSON(json: any): GetPolicyResponseShipping {
	return GetPolicyResponseShippingFromJSONTyped(json, false);
}
export function GetPolicyResponseShippingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPolicyResponseShipping {
	if (json == null) return json;
	return {
		'defaultPresetId': json['defaultPresetId'] ?? undefined,
		'presets': ((json['presets'] as Array<any>).map(GetPolicyResponseShippingPresetsFromJSON)),
	};
}
export function GetPolicyResponseShippingToJSON(value?: GetPolicyResponseShipping | null): any {
	if (value == null) return value;
	return {
		'defaultPresetId': value.defaultPresetId,
		'presets': ((value.presets as Array<any>).map(GetPolicyResponseShippingPresetsToJSON)),
	};
}
