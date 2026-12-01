export interface GetWorldGameMineResponseDataLatestPublish {
	id: string;
	state: string;
	versionNumber?: number | null;
	rolloutPercent: number;
	reviewNote?: string | null;
	at: string;
}
export function GetWorldGameMineResponseDataLatestPublishFromJSON(json: any): GetWorldGameMineResponseDataLatestPublish {
	return GetWorldGameMineResponseDataLatestPublishFromJSONTyped(json, false);
}
export function GetWorldGameMineResponseDataLatestPublishFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameMineResponseDataLatestPublish {
	if (json == null) return json;
	return {
		'id': json['id'],
		'state': json['state'],
		'versionNumber': json['versionNumber'] ?? undefined,
		'rolloutPercent': json['rolloutPercent'],
		'reviewNote': json['reviewNote'] ?? undefined,
		'at': json['at'],
	};
}
export function GetWorldGameMineResponseDataLatestPublishToJSON(value?: GetWorldGameMineResponseDataLatestPublish | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'state': value.state,
		'versionNumber': value.versionNumber,
		'rolloutPercent': value.rolloutPercent,
		'reviewNote': value.reviewNote,
		'at': value.at,
	};
}
