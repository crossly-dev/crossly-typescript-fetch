import { GetWorldExperienceAdResponseAds, GetWorldExperienceAdResponseAdsFromJSON, GetWorldExperienceAdResponseAdsToJSON } from './GetWorldExperienceAdResponseAds.ts';
export interface GetWorldExperienceAdResponse {
	ads: GetWorldExperienceAdResponseAds;
}
export function GetWorldExperienceAdResponseFromJSON(json: any): GetWorldExperienceAdResponse {
	return GetWorldExperienceAdResponseFromJSONTyped(json, false);
}
export function GetWorldExperienceAdResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAdResponse {
	if (json == null) return json;
	return {
		'ads': GetWorldExperienceAdResponseAdsFromJSON(json['ads']),
	};
}
export function GetWorldExperienceAdResponseToJSON(value?: GetWorldExperienceAdResponse | null): any {
	if (value == null) return value;
	return {
		'ads': GetWorldExperienceAdResponseAdsToJSON(value.ads),
	};
}
