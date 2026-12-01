export interface ListWorldExperienceServersItem {
	id: string;
	placeId: string;
	versionId: string;
	region: string;
	kind: string;
	status: string;
	players: number;
	maxPlayers: number;
	health: { [key: string]: any; };
	startedAt?: string | null;
	lastHeartbeatAt?: string | null;
}
export function ListWorldExperienceServersItemFromJSON(json: any): ListWorldExperienceServersItem {
	return ListWorldExperienceServersItemFromJSONTyped(json, false);
}
export function ListWorldExperienceServersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceServersItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'placeId': json['placeId'],
		'versionId': json['versionId'],
		'region': json['region'],
		'kind': json['kind'],
		'status': json['status'],
		'players': json['players'],
		'maxPlayers': json['maxPlayers'],
		'health': json['health'],
		'startedAt': json['startedAt'] ?? undefined,
		'lastHeartbeatAt': json['lastHeartbeatAt'] ?? undefined,
	};
}
export function ListWorldExperienceServersItemToJSON(value?: ListWorldExperienceServersItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'placeId': value.placeId,
		'versionId': value.versionId,
		'region': value.region,
		'kind': value.kind,
		'status': value.status,
		'players': value.players,
		'maxPlayers': value.maxPlayers,
		'health': value.health,
		'startedAt': value.startedAt,
		'lastHeartbeatAt': value.lastHeartbeatAt,
	};
}
