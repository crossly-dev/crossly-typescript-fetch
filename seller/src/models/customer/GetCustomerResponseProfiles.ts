export interface GetCustomerResponseProfiles {
	platform: string;
	handle: string;
	platformUserId?: string | null;
	displayName?: string | null;
	/** Always a Crossly CDN url — buyer avatars are rehosted, never hotlinked. */
	avatarUrl?: string | null;
	profileUrl?: string | null;
	/** Star rating normalised to 0–5, only where the marketplace has stars. */
	rating?: number | null;
	ratingCount?: number | null;
	/** eBay-style net feedback score. */
	feedbackScore?: number | null;
	/** 0–100. */
	positivePercent?: number | null;
	/** ISO timestamp. */
	memberSince?: string | null;
	location?: string | null;
	followersCount?: number | null;
	followingCount?: number | null;
	listingsCount?: number | null;
	soldCount?: number | null;
	purchasesCount?: number | null;
	verified?: boolean | null;
	badges: Array<string>;
	source: GetCustomerResponseProfilesSourceEnum;
	/** ISO timestamp of the last enrichment attempt. */
	fetchedAt?: string | null;
	fetchStatus: GetCustomerResponseProfilesFetchStatusEnum;
}
export enum GetCustomerResponseProfilesSourceEnum {
	Crossly = 'crossly',
	Order = 'order',
	ProfileFetch = 'profile_fetch'
}/**
*/
export enum GetCustomerResponseProfilesFetchStatusEnum {
	Ok = 'ok',
	Error = 'error',
	Unsupported = 'unsupported',
	NotFound = 'not_found'
}
export function GetCustomerResponseProfilesFromJSON(json: any): GetCustomerResponseProfiles {
	return GetCustomerResponseProfilesFromJSONTyped(json, false);
}
export function GetCustomerResponseProfilesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCustomerResponseProfiles {
	if (json == null) return json;
	return {
		'platform': json['platform'],
		'handle': json['handle'],
		'platformUserId': json['platformUserId'] ?? undefined,
		'displayName': json['displayName'] ?? undefined,
		'avatarUrl': json['avatarUrl'] ?? undefined,
		'profileUrl': json['profileUrl'] ?? undefined,
		'rating': json['rating'] ?? undefined,
		'ratingCount': json['ratingCount'] ?? undefined,
		'feedbackScore': json['feedbackScore'] ?? undefined,
		'positivePercent': json['positivePercent'] ?? undefined,
		'memberSince': json['memberSince'] ?? undefined,
		'location': json['location'] ?? undefined,
		'followersCount': json['followersCount'] ?? undefined,
		'followingCount': json['followingCount'] ?? undefined,
		'listingsCount': json['listingsCount'] ?? undefined,
		'soldCount': json['soldCount'] ?? undefined,
		'purchasesCount': json['purchasesCount'] ?? undefined,
		'verified': json['verified'] ?? undefined,
		'badges': json['badges'],
		'source': json['source'],
		'fetchedAt': json['fetchedAt'] ?? undefined,
		'fetchStatus': json['fetchStatus'],
	};
}
export function GetCustomerResponseProfilesToJSON(value?: GetCustomerResponseProfiles | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
		'handle': value.handle,
		'platformUserId': value.platformUserId,
		'displayName': value.displayName,
		'avatarUrl': value.avatarUrl,
		'profileUrl': value.profileUrl,
		'rating': value.rating,
		'ratingCount': value.ratingCount,
		'feedbackScore': value.feedbackScore,
		'positivePercent': value.positivePercent,
		'memberSince': value.memberSince,
		'location': value.location,
		'followersCount': value.followersCount,
		'followingCount': value.followingCount,
		'listingsCount': value.listingsCount,
		'soldCount': value.soldCount,
		'purchasesCount': value.purchasesCount,
		'verified': value.verified,
		'badges': value.badges,
		'source': value.source,
		'fetchedAt': value.fetchedAt,
		'fetchStatus': value.fetchStatus,
	};
}
