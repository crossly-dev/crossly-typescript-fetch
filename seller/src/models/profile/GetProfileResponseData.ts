import { exists } from '../../runtime.ts';
import { CreateProfilePublishResponseDataDocument, CreateProfilePublishResponseDataDocumentFromJSON, CreateProfilePublishResponseDataDocumentToJSON } from './CreateProfilePublishResponseDataDocument.ts';
import { GetProfileResponseDataDraft, GetProfileResponseDataDraftFromJSON, GetProfileResponseDataDraftToJSON } from './GetProfileResponseDataDraft.ts';
export interface GetProfileResponseData {
	handle: string;
	document?: CreateProfilePublishResponseDataDocument | null;
	draft: GetProfileResponseDataDraft;
	publishedAt?: string | null;
	draftUpdatedAt?: string | null;
	hasUnpublishedChanges: boolean;
}
export function GetProfileResponseDataFromJSON(json: any): GetProfileResponseData {
	return GetProfileResponseDataFromJSONTyped(json, false);
}
export function GetProfileResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProfileResponseData {
	if (json == null) return json;
	return {
		'handle': json['handle'],
		'document': !exists(json, 'document') ? undefined : CreateProfilePublishResponseDataDocumentFromJSON(json['document']),
		'draft': GetProfileResponseDataDraftFromJSON(json['draft']),
		'publishedAt': json['publishedAt'] ?? undefined,
		'draftUpdatedAt': json['draftUpdatedAt'] ?? undefined,
		'hasUnpublishedChanges': json['hasUnpublishedChanges'],
	};
}
export function GetProfileResponseDataToJSON(value?: GetProfileResponseData | null): any {
	if (value == null) return value;
	return {
		'handle': value.handle,
		'document': CreateProfilePublishResponseDataDocumentToJSON(value.document),
		'draft': GetProfileResponseDataDraftToJSON(value.draft),
		'publishedAt': value.publishedAt,
		'draftUpdatedAt': value.draftUpdatedAt,
		'hasUnpublishedChanges': value.hasUnpublishedChanges,
	};
}
