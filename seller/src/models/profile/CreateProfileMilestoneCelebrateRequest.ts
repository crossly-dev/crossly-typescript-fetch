export interface CreateProfileMilestoneCelebrateRequest {
	percentOff?: number;
	hours?: number;
	bannerText?: string;
}
export function CreateProfileMilestoneCelebrateRequestFromJSON(json: any): CreateProfileMilestoneCelebrateRequest {
	return CreateProfileMilestoneCelebrateRequestFromJSONTyped(json, false);
}
export function CreateProfileMilestoneCelebrateRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateProfileMilestoneCelebrateRequest {
	if (json == null) return json;
	return {
		'percentOff': json['percentOff'] ?? undefined,
		'hours': json['hours'] ?? undefined,
		'bannerText': json['bannerText'] ?? undefined,
	};
}
export function CreateProfileMilestoneCelebrateRequestToJSON(value?: CreateProfileMilestoneCelebrateRequest | null): any {
	if (value == null) return value;
	return {
		'percentOff': value.percentOff,
		'hours': value.hours,
		'bannerText': value.bannerText,
	};
}
