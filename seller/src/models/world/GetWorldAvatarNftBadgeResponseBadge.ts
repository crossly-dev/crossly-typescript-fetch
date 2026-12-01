export interface GetWorldAvatarNftBadgeResponseBadge {
	chain: string;
	contract: string;
	tokenId: string;
	image: string;
}
export function GetWorldAvatarNftBadgeResponseBadgeFromJSON(json: any): GetWorldAvatarNftBadgeResponseBadge {
	return GetWorldAvatarNftBadgeResponseBadgeFromJSONTyped(json, false);
}
export function GetWorldAvatarNftBadgeResponseBadgeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldAvatarNftBadgeResponseBadge {
	if (json == null) return json;
	return {
		'chain': json['chain'],
		'contract': json['contract'],
		'tokenId': json['tokenId'],
		'image': json['image'],
	};
}
export function GetWorldAvatarNftBadgeResponseBadgeToJSON(value?: GetWorldAvatarNftBadgeResponseBadge | null): any {
	if (value == null) return value;
	return {
		'chain': value.chain,
		'contract': value.contract,
		'tokenId': value.tokenId,
		'image': value.image,
	};
}
