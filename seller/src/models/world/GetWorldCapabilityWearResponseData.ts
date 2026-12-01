import { GetWorldCapabilityWearResponseDataPicks, GetWorldCapabilityWearResponseDataPicksFromJSON, GetWorldCapabilityWearResponseDataPicksToJSON } from './GetWorldCapabilityWearResponseDataPicks.ts';
import { GetWorldCapabilityWearResponseDataWorn, GetWorldCapabilityWearResponseDataWornFromJSON, GetWorldCapabilityWearResponseDataWornToJSON } from './GetWorldCapabilityWearResponseDataWorn.ts';
export interface GetWorldCapabilityWearResponseData {
	picks: GetWorldCapabilityWearResponseDataPicks;
	worn: Array<GetWorldCapabilityWearResponseDataWorn>;
}
export function GetWorldCapabilityWearResponseDataFromJSON(json: any): GetWorldCapabilityWearResponseData {
	return GetWorldCapabilityWearResponseDataFromJSONTyped(json, false);
}
export function GetWorldCapabilityWearResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldCapabilityWearResponseData {
	if (json == null) return json;
	return {
		'picks': GetWorldCapabilityWearResponseDataPicksFromJSON(json['picks']),
		'worn': ((json['worn'] as Array<any>).map(GetWorldCapabilityWearResponseDataWornFromJSON)),
	};
}
export function GetWorldCapabilityWearResponseDataToJSON(value?: GetWorldCapabilityWearResponseData | null): any {
	if (value == null) return value;
	return {
		'picks': GetWorldCapabilityWearResponseDataPicksToJSON(value.picks),
		'worn': ((value.worn as Array<any>).map(GetWorldCapabilityWearResponseDataWornToJSON)),
	};
}
