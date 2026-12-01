import { GetCreatorCardSetProgressResponseData, GetCreatorCardSetProgressResponseDataFromJSON, GetCreatorCardSetProgressResponseDataToJSON } from './GetCreatorCardSetProgressResponseData.ts';
export interface ListCreatorCardSetsItem {
	id: string;
	gameId: string;
	setCode: string;
	name: string;
	cards: number;
	publishedVersion?: number | null;
	publishedSemver?: string | null;
	publishedAt?: string | null;
	updatedAt: string;
	progress: GetCreatorCardSetProgressResponseData;
}
export function ListCreatorCardSetsItemFromJSON(json: any): ListCreatorCardSetsItem {
	return ListCreatorCardSetsItemFromJSONTyped(json, false);
}
export function ListCreatorCardSetsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListCreatorCardSetsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'gameId': json['gameId'],
		'setCode': json['setCode'],
		'name': json['name'],
		'cards': json['cards'],
		'publishedVersion': json['publishedVersion'] ?? undefined,
		'publishedSemver': json['publishedSemver'] ?? undefined,
		'publishedAt': json['publishedAt'] ?? undefined,
		'updatedAt': json['updatedAt'],
		'progress': GetCreatorCardSetProgressResponseDataFromJSON(json['progress']),
	};
}
export function ListCreatorCardSetsItemToJSON(value?: ListCreatorCardSetsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'gameId': value.gameId,
		'setCode': value.setCode,
		'name': value.name,
		'cards': value.cards,
		'publishedVersion': value.publishedVersion,
		'publishedSemver': value.publishedSemver,
		'publishedAt': value.publishedAt,
		'updatedAt': value.updatedAt,
		'progress': GetCreatorCardSetProgressResponseDataToJSON(value.progress),
	};
}
