export interface CreateTcgCreatorGameResponseData {
	gameId: string;
	version: number;
	versionId: string;
	status: string;
	cards: number;
}
export function CreateTcgCreatorGameResponseDataFromJSON(json: any): CreateTcgCreatorGameResponseData {
	return CreateTcgCreatorGameResponseDataFromJSONTyped(json, false);
}
export function CreateTcgCreatorGameResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateTcgCreatorGameResponseData {
	if (json == null) return json;
	return {
		'gameId': json['gameId'],
		'version': json['version'],
		'versionId': json['versionId'],
		'status': json['status'],
		'cards': json['cards'],
	};
}
export function CreateTcgCreatorGameResponseDataToJSON(value?: CreateTcgCreatorGameResponseData | null): any {
	if (value == null) return value;
	return {
		'gameId': value.gameId,
		'version': value.version,
		'versionId': value.versionId,
		'status': value.status,
		'cards': value.cards,
	};
}
