import { exists } from '../../runtime.ts';
import { GetAccountDeletionStatusResponsePending, GetAccountDeletionStatusResponsePendingFromJSON, GetAccountDeletionStatusResponsePendingToJSON } from './GetAccountDeletionStatusResponsePending.ts';
export interface GetAccountDeletionStatusResponse {
	pending?: GetAccountDeletionStatusResponsePending | null;
}
export function GetAccountDeletionStatusResponseFromJSON(json: any): GetAccountDeletionStatusResponse {
	return GetAccountDeletionStatusResponseFromJSONTyped(json, false);
}
export function GetAccountDeletionStatusResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAccountDeletionStatusResponse {
	if (json == null) return json;
	return {
		'pending': !exists(json, 'pending') ? undefined : GetAccountDeletionStatusResponsePendingFromJSON(json['pending']),
	};
}
export function GetAccountDeletionStatusResponseToJSON(value?: GetAccountDeletionStatusResponse | null): any {
	if (value == null) return value;
	return {
		'pending': GetAccountDeletionStatusResponsePendingToJSON(value.pending),
	};
}
