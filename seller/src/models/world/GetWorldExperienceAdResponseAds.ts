import { GetWorldExperienceAdResponseAdsSlots, GetWorldExperienceAdResponseAdsSlotsFromJSON, GetWorldExperienceAdResponseAdsSlotsToJSON } from './GetWorldExperienceAdResponseAdsSlots.ts';
export interface GetWorldExperienceAdResponseAds {
	label: string;
	eligible: boolean;
	reason?: string | null;
	refreshAfterMs: number;
	slots: Array<GetWorldExperienceAdResponseAdsSlots>;
}
export function GetWorldExperienceAdResponseAdsFromJSON(json: any): GetWorldExperienceAdResponseAds {
	return GetWorldExperienceAdResponseAdsFromJSONTyped(json, false);
}
export function GetWorldExperienceAdResponseAdsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAdResponseAds {
	if (json == null) return json;
	return {
		'label': json['label'],
		'eligible': json['eligible'],
		'reason': json['reason'] ?? undefined,
		'refreshAfterMs': json['refreshAfterMs'],
		'slots': ((json['slots'] as Array<any>).map(GetWorldExperienceAdResponseAdsSlotsFromJSON)),
	};
}
export function GetWorldExperienceAdResponseAdsToJSON(value?: GetWorldExperienceAdResponseAds | null): any {
	if (value == null) return value;
	return {
		'label': value.label,
		'eligible': value.eligible,
		'reason': value.reason,
		'refreshAfterMs': value.refreshAfterMs,
		'slots': ((value.slots as Array<any>).map(GetWorldExperienceAdResponseAdsSlotsToJSON)),
	};
}
