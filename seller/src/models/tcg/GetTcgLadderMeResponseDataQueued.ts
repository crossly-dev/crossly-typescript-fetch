export interface GetTcgLadderMeResponseDataQueued {
	since: string;
	deckId: string;
}
export function GetTcgLadderMeResponseDataQueuedFromJSON(json: any): GetTcgLadderMeResponseDataQueued {
	return GetTcgLadderMeResponseDataQueuedFromJSONTyped(json, false);
}
export function GetTcgLadderMeResponseDataQueuedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetTcgLadderMeResponseDataQueued {
	if (json == null) return json;
	return {
		'since': json['since'],
		'deckId': json['deckId'],
	};
}
export function GetTcgLadderMeResponseDataQueuedToJSON(value?: GetTcgLadderMeResponseDataQueued | null): any {
	if (value == null) return value;
	return {
		'since': value.since,
		'deckId': value.deckId,
	};
}
