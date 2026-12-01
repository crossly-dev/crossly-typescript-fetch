import { CreateCreatorCardGamePublishResponseDataSubmitted, CreateCreatorCardGamePublishResponseDataSubmittedFromJSON, CreateCreatorCardGamePublishResponseDataSubmittedToJSON } from './CreateCreatorCardGamePublishResponseDataSubmitted.ts';
import { CreatorCardSetResponseDataCheck, CreatorCardSetResponseDataCheckFromJSON, CreatorCardSetResponseDataCheckToJSON } from '../common/CreatorCardSetResponseDataCheck.ts';
import { CreatorCardSetResponseDataDraft, CreatorCardSetResponseDataDraftFromJSON, CreatorCardSetResponseDataDraftToJSON } from '../common/CreatorCardSetResponseDataDraft.ts';
export interface CreateCreatorCardSetPublishResponseData {
	id: string;
	name: string;
	updatedAt: string;
	check: CreatorCardSetResponseDataCheck;
	publishedAt?: string | null;
	submitted: CreateCreatorCardGamePublishResponseDataSubmitted;
	gameId: string;
	setCode: string;
	publishedVersion?: number | null;
	publishedSemver?: string | null;
	draft: CreatorCardSetResponseDataDraft;
}
export function CreateCreatorCardSetPublishResponseDataFromJSON(json: any): CreateCreatorCardSetPublishResponseData {
	return CreateCreatorCardSetPublishResponseDataFromJSONTyped(json, false);
}
export function CreateCreatorCardSetPublishResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorCardSetPublishResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'updatedAt': json['updatedAt'],
		'check': CreatorCardSetResponseDataCheckFromJSON(json['check']),
		'publishedAt': json['publishedAt'] ?? undefined,
		'submitted': CreateCreatorCardGamePublishResponseDataSubmittedFromJSON(json['submitted']),
		'gameId': json['gameId'],
		'setCode': json['setCode'],
		'publishedVersion': json['publishedVersion'] ?? undefined,
		'publishedSemver': json['publishedSemver'] ?? undefined,
		'draft': CreatorCardSetResponseDataDraftFromJSON(json['draft']),
	};
}
export function CreateCreatorCardSetPublishResponseDataToJSON(value?: CreateCreatorCardSetPublishResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'updatedAt': value.updatedAt,
		'check': CreatorCardSetResponseDataCheckToJSON(value.check),
		'publishedAt': value.publishedAt,
		'submitted': CreateCreatorCardGamePublishResponseDataSubmittedToJSON(value.submitted),
		'gameId': value.gameId,
		'setCode': value.setCode,
		'publishedVersion': value.publishedVersion,
		'publishedSemver': value.publishedSemver,
		'draft': CreatorCardSetResponseDataDraftToJSON(value.draft),
	};
}
