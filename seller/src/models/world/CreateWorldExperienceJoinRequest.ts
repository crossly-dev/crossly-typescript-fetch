export interface CreateWorldExperienceJoinRequest {
	placeId?: string;
	followUserId?: string;
	reservedCode?: string;
	/** Studio cloud playtest: join this test version of the place (owner only). */
	testVersionId?: string;
	/** A public server picked from the game page's server list (409 server_full / server_gone when it cannot take you). */
	serverId?: string;
	/** The client joining (analytics breakdowns + live-ops platform targeting). */
	platform?: CreateWorldExperienceJoinRequestPlatformEnum;
	/** The client runs LocalScripts (03 §3.2): a Crossly World build with the client script engine. */
	clientScripts?: boolean;
	/** Where the player came from: plaza, search, share, listing, notification, friend, … (acquisition reports). */
	source?: string;
	/** Round trips the client measured per region (GET …/worlds/regions probe URLs), ms: the join routes to the nearest region with room. */
	pings?: { [key: string]: any; };
}
export enum CreateWorldExperienceJoinRequestPlatformEnum {
	App = 'app',
	Web = 'web',
	Godot = 'godot'
}
export function CreateWorldExperienceJoinRequestFromJSON(json: any): CreateWorldExperienceJoinRequest {
	return CreateWorldExperienceJoinRequestFromJSONTyped(json, false);
}
export function CreateWorldExperienceJoinRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceJoinRequest {
	if (json == null) return json;
	return {
		'placeId': json['placeId'] ?? undefined,
		'followUserId': json['followUserId'] ?? undefined,
		'reservedCode': json['reservedCode'] ?? undefined,
		'testVersionId': json['testVersionId'] ?? undefined,
		'serverId': json['serverId'] ?? undefined,
		'platform': json['platform'] ?? undefined,
		'clientScripts': json['clientScripts'] ?? undefined,
		'source': json['source'] ?? undefined,
		'pings': json['pings'] ?? undefined,
	};
}
export function CreateWorldExperienceJoinRequestToJSON(value?: CreateWorldExperienceJoinRequest | null): any {
	if (value == null) return value;
	return {
		'placeId': value.placeId,
		'followUserId': value.followUserId,
		'reservedCode': value.reservedCode,
		'testVersionId': value.testVersionId,
		'serverId': value.serverId,
		'platform': value.platform,
		'clientScripts': value.clientScripts,
		'source': value.source,
		'pings': value.pings,
	};
}
