export interface GetSpatialPartyResponsePartyMembers {
	userId: string;
	name: string;
	role: GetSpatialPartyResponsePartyMembersRoleEnum;
	joinedAt: string;
	/** The PLACE they are in right now (base slug), or null when not in the world. Party-only. */
	place?: string | null;
	placeName?: string | null;
	/** Which copy of that place (1 = the place itself). */
	copy?: number | null;
}
export enum GetSpatialPartyResponsePartyMembersRoleEnum {
	Member = 'member',
	Leader = 'leader'
}
export function GetSpatialPartyResponsePartyMembersFromJSON(json: any): GetSpatialPartyResponsePartyMembers {
	return GetSpatialPartyResponsePartyMembersFromJSONTyped(json, false);
}
export function GetSpatialPartyResponsePartyMembersFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSpatialPartyResponsePartyMembers {
	if (json == null) return json;
	return {
		'userId': json['userId'],
		'name': json['name'],
		'role': json['role'],
		'joinedAt': json['joinedAt'],
		'place': json['place'] ?? undefined,
		'placeName': json['placeName'] ?? undefined,
		'copy': json['copy'] ?? undefined,
	};
}
export function GetSpatialPartyResponsePartyMembersToJSON(value?: GetSpatialPartyResponsePartyMembers | null): any {
	if (value == null) return value;
	return {
		'userId': value.userId,
		'name': value.name,
		'role': value.role,
		'joinedAt': value.joinedAt,
		'place': value.place,
		'placeName': value.placeName,
		'copy': value.copy,
	};
}
