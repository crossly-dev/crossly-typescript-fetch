export interface GetWorldExperienceShopResponseData {
	experienceId: string;
	username: string;
	displayName?: string | null;
	href: string;
	listings: number;
}
export function GetWorldExperienceShopResponseDataFromJSON(json: any): GetWorldExperienceShopResponseData {
	return GetWorldExperienceShopResponseDataFromJSONTyped(json, false);
}
export function GetWorldExperienceShopResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldExperienceShopResponseData {
	if (json == null) return json;
	return {
		'experienceId': json['experienceId'],
		'username': json['username'],
		'displayName': json['displayName'] ?? undefined,
		'href': json['href'],
		'listings': json['listings'],
	};
}
export function GetWorldExperienceShopResponseDataToJSON(value?: GetWorldExperienceShopResponseData | null): any {
	if (value == null) return value;
	return {
		'experienceId': value.experienceId,
		'username': value.username,
		'displayName': value.displayName,
		'href': value.href,
		'listings': value.listings,
	};
}
