import { GetMagicDraftResponseDraft, GetMagicDraftResponseDraftFromJSON, GetMagicDraftResponseDraftToJSON } from './GetMagicDraftResponseDraft.ts';
export interface GetMagicDraftResponse {
	draft: GetMagicDraftResponseDraft;
}
export function GetMagicDraftResponseFromJSON(json: any): GetMagicDraftResponse {
	return GetMagicDraftResponseFromJSONTyped(json, false);
}
export function GetMagicDraftResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMagicDraftResponse {
	if (json == null) return json;
	return {
		'draft': GetMagicDraftResponseDraftFromJSON(json['draft']),
	};
}
export function GetMagicDraftResponseToJSON(value?: GetMagicDraftResponse | null): any {
	if (value == null) return value;
	return {
		'draft': GetMagicDraftResponseDraftToJSON(value.draft),
	};
}
