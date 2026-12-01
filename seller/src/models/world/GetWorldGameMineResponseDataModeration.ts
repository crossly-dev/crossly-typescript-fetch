export interface GetWorldGameMineResponseDataModeration {
	state: string;
	reason?: string | null;
	at?: string | null;
}
export function GetWorldGameMineResponseDataModerationFromJSON(json: any): GetWorldGameMineResponseDataModeration {
	return GetWorldGameMineResponseDataModerationFromJSONTyped(json, false);
}
export function GetWorldGameMineResponseDataModerationFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGameMineResponseDataModeration {
	if (json == null) return json;
	return {
		'state': json['state'],
		'reason': json['reason'] ?? undefined,
		'at': json['at'] ?? undefined,
	};
}
export function GetWorldGameMineResponseDataModerationToJSON(value?: GetWorldGameMineResponseDataModeration | null): any {
	if (value == null) return value;
	return {
		'state': value.state,
		'reason': value.reason,
		'at': value.at,
	};
}
