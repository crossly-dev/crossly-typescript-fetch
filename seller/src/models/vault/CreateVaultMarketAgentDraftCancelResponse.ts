import { exists } from '../../runtime.ts';
import { CreateVaultMarketAgentDraftCancelResponseDraft, CreateVaultMarketAgentDraftCancelResponseDraftFromJSON, CreateVaultMarketAgentDraftCancelResponseDraftToJSON } from './CreateVaultMarketAgentDraftCancelResponseDraft.ts';
export interface CreateVaultMarketAgentDraftCancelResponse {
	ok: boolean;
	draft?: CreateVaultMarketAgentDraftCancelResponseDraft | null;
}
export function CreateVaultMarketAgentDraftCancelResponseFromJSON(json: any): CreateVaultMarketAgentDraftCancelResponse {
	return CreateVaultMarketAgentDraftCancelResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketAgentDraftCancelResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketAgentDraftCancelResponse {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'draft': !exists(json, 'draft') ? undefined : CreateVaultMarketAgentDraftCancelResponseDraftFromJSON(json['draft']),
	};
}
export function CreateVaultMarketAgentDraftCancelResponseToJSON(value?: CreateVaultMarketAgentDraftCancelResponse | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'draft': CreateVaultMarketAgentDraftCancelResponseDraftToJSON(value.draft),
	};
}
