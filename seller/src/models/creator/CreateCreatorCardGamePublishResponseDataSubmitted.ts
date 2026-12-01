export interface CreateCreatorCardGamePublishResponseDataSubmitted {
	gameId: string;
	version: number;
	status: string;
}
export function CreateCreatorCardGamePublishResponseDataSubmittedFromJSON(json: any): CreateCreatorCardGamePublishResponseDataSubmitted {
	return CreateCreatorCardGamePublishResponseDataSubmittedFromJSONTyped(json, false);
}
export function CreateCreatorCardGamePublishResponseDataSubmittedFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorCardGamePublishResponseDataSubmitted {
	if (json == null) return json;
	return {
		'gameId': json['gameId'],
		'version': json['version'],
		'status': json['status'],
	};
}
export function CreateCreatorCardGamePublishResponseDataSubmittedToJSON(value?: CreateCreatorCardGamePublishResponseDataSubmitted | null): any {
	if (value == null) return value;
	return {
		'gameId': value.gameId,
		'version': value.version,
		'status': value.status,
	};
}
