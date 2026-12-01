import { GetSellerProfileResponseDataResolvedPersonVacation, GetSellerProfileResponseDataResolvedPersonVacationFromJSON, GetSellerProfileResponseDataResolvedPersonVacationToJSON } from './GetSellerProfileResponseDataResolvedPersonVacation.ts';
export interface GetSellerProfileResponseDataResolvedPerson {
	handle: string;
	displayName: string;
	avatarUrl?: string | null;
	bannerUrl?: string | null;
	bio?: string | null;
	tagline?: string | null;
	memberSince?: string | null;
	isVerified: boolean;
	vacation: GetSellerProfileResponseDataResolvedPersonVacation;
}
export function GetSellerProfileResponseDataResolvedPersonFromJSON(json: any): GetSellerProfileResponseDataResolvedPerson {
	return GetSellerProfileResponseDataResolvedPersonFromJSONTyped(json, false);
}
export function GetSellerProfileResponseDataResolvedPersonFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSellerProfileResponseDataResolvedPerson {
	if (json == null) return json;
	return {
		'handle': json['handle'],
		'displayName': json['displayName'],
		'avatarUrl': json['avatarUrl'] ?? undefined,
		'bannerUrl': json['bannerUrl'] ?? undefined,
		'bio': json['bio'] ?? undefined,
		'tagline': json['tagline'] ?? undefined,
		'memberSince': json['memberSince'] ?? undefined,
		'isVerified': json['isVerified'],
		'vacation': GetSellerProfileResponseDataResolvedPersonVacationFromJSON(json['vacation']),
	};
}
export function GetSellerProfileResponseDataResolvedPersonToJSON(value?: GetSellerProfileResponseDataResolvedPerson | null): any {
	if (value == null) return value;
	return {
		'handle': value.handle,
		'displayName': value.displayName,
		'avatarUrl': value.avatarUrl,
		'bannerUrl': value.bannerUrl,
		'bio': value.bio,
		'tagline': value.tagline,
		'memberSince': value.memberSince,
		'isVerified': value.isVerified,
		'vacation': GetSellerProfileResponseDataResolvedPersonVacationToJSON(value.vacation),
	};
}
