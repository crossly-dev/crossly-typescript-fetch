import { CreatorCardSetResponseDataCheck, CreatorCardSetResponseDataCheckFromJSON, CreatorCardSetResponseDataCheckToJSON } from './CreatorCardSetResponseDataCheck.ts';
import { CreatorCardSetResponseDataDraft, CreatorCardSetResponseDataDraftFromJSON, CreatorCardSetResponseDataDraftToJSON } from './CreatorCardSetResponseDataDraft.ts';
export interface CreatorCardSetResponseData {
	id: string;
	name: string;
	updatedAt: string;
	check: CreatorCardSetResponseDataCheck;
	publishedAt?: string | null;
	gameId: string;
	setCode: string;
	publishedVersion?: number | null;
	publishedSemver?: string | null;
	draft: CreatorCardSetResponseDataDraft;
}
export function CreatorCardSetResponseDataFromJSON(json: any): CreatorCardSetResponseData {
	return CreatorCardSetResponseDataFromJSONTyped(json, false);
}
export function CreatorCardSetResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatorCardSetResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'updatedAt': json['updatedAt'],
		'check': CreatorCardSetResponseDataCheckFromJSON(json['check']),
		'publishedAt': json['publishedAt'] ?? undefined,
		'gameId': json['gameId'],
		'setCode': json['setCode'],
		'publishedVersion': json['publishedVersion'] ?? undefined,
		'publishedSemver': json['publishedSemver'] ?? undefined,
		'draft': CreatorCardSetResponseDataDraftFromJSON(json['draft']),
	};
}
export function CreatorCardSetResponseDataToJSON(value?: CreatorCardSetResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'updatedAt': value.updatedAt,
		'check': CreatorCardSetResponseDataCheckToJSON(value.check),
		'publishedAt': value.publishedAt,
		'gameId': value.gameId,
		'setCode': value.setCode,
		'publishedVersion': value.publishedVersion,
		'publishedSemver': value.publishedSemver,
		'draft': CreatorCardSetResponseDataDraftToJSON(value.draft),
	};
}
