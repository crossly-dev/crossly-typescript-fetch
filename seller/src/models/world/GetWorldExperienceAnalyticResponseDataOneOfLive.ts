export interface GetWorldExperienceAnalyticResponseDataOneOfLive {
	ccu: number;
	servers: number;
}
export function GetWorldExperienceAnalyticResponseDataOneOfLiveFromJSON(json: any): GetWorldExperienceAnalyticResponseDataOneOfLive {
	return GetWorldExperienceAnalyticResponseDataOneOfLiveFromJSONTyped(json, false);
}
export function GetWorldExperienceAnalyticResponseDataOneOfLiveFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceAnalyticResponseDataOneOfLive {
	if (json == null) return json;
	return {
		'ccu': json['ccu'],
		'servers': json['servers'],
	};
}
export function GetWorldExperienceAnalyticResponseDataOneOfLiveToJSON(value?: GetWorldExperienceAnalyticResponseDataOneOfLive | null): any {
	if (value == null) return value;
	return {
		'ccu': value.ccu,
		'servers': value.servers,
	};
}
