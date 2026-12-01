import { exists } from '../../runtime.ts';
export interface GetSellerProfileResponseDataProfile {
	username: string;
	displayName?: string | null;
	/** Still the generated default — the storefront nudge asks about it. */
	displayNameAuto: boolean;
	bio?: string | null;
	tagline?: string | null;
	bannerImageUrl?: string | null;
	avatarUrl?: string | null;
	accentColor: string;
	showStats: boolean;
	showInventory: boolean;
	instagramUrl?: string | null;
	tiktokUrl?: string | null;
	youtubeUrl?: string | null;
	websiteUrl?: string | null;
	totalItemsSold?: number | null;
	totalRevenueCents?: number | null;
	avgResponseTimeHours?: number | null;
	isVerified: boolean;
	isPublic: boolean;
	memberSince: Date;
	vacationMode: boolean;
	vacationMessage?: string | null;
	vacationUntil?: Date | null;
}
export function GetSellerProfileResponseDataProfileFromJSON(json: any): GetSellerProfileResponseDataProfile {
	return GetSellerProfileResponseDataProfileFromJSONTyped(json, false);
}
export function GetSellerProfileResponseDataProfileFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSellerProfileResponseDataProfile {
	if (json == null) return json;
	return {
		'username': json['username'],
		'displayName': json['displayName'] ?? undefined,
		'displayNameAuto': json['displayNameAuto'],
		'bio': json['bio'] ?? undefined,
		'tagline': json['tagline'] ?? undefined,
		'bannerImageUrl': json['bannerImageUrl'] ?? undefined,
		'avatarUrl': json['avatarUrl'] ?? undefined,
		'accentColor': json['accentColor'],
		'showStats': json['showStats'],
		'showInventory': json['showInventory'],
		'instagramUrl': json['instagramUrl'] ?? undefined,
		'tiktokUrl': json['tiktokUrl'] ?? undefined,
		'youtubeUrl': json['youtubeUrl'] ?? undefined,
		'websiteUrl': json['websiteUrl'] ?? undefined,
		'totalItemsSold': json['totalItemsSold'] ?? undefined,
		'totalRevenueCents': json['totalRevenueCents'] ?? undefined,
		'avgResponseTimeHours': json['avgResponseTimeHours'] ?? undefined,
		'isVerified': json['isVerified'],
		'isPublic': json['isPublic'],
		'memberSince': (new Date(json['memberSince'])),
		'vacationMode': json['vacationMode'],
		'vacationMessage': json['vacationMessage'] ?? undefined,
		'vacationUntil': !exists(json, 'vacationUntil') ? undefined : (json['vacationUntil'] === null ? null : new Date(json['vacationUntil'])),
	};
}
export function GetSellerProfileResponseDataProfileToJSON(value?: GetSellerProfileResponseDataProfile | null): any {
	if (value == null) return value;
	return {
		'username': value.username,
		'displayName': value.displayName,
		'displayNameAuto': value.displayNameAuto,
		'bio': value.bio,
		'tagline': value.tagline,
		'bannerImageUrl': value.bannerImageUrl,
		'avatarUrl': value.avatarUrl,
		'accentColor': value.accentColor,
		'showStats': value.showStats,
		'showInventory': value.showInventory,
		'instagramUrl': value.instagramUrl,
		'tiktokUrl': value.tiktokUrl,
		'youtubeUrl': value.youtubeUrl,
		'websiteUrl': value.websiteUrl,
		'totalItemsSold': value.totalItemsSold,
		'totalRevenueCents': value.totalRevenueCents,
		'avgResponseTimeHours': value.avgResponseTimeHours,
		'isVerified': value.isVerified,
		'isPublic': value.isPublic,
		'memberSince': (value.memberSince.toISOString()),
		'vacationMode': value.vacationMode,
		'vacationMessage': value.vacationMessage,
		'vacationUntil': value.vacationUntil === undefined ? undefined : (value.vacationUntil === null ? null : value.vacationUntil.toISOString()),
	};
}
