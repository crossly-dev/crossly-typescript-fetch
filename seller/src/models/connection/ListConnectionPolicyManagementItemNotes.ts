export interface ListConnectionPolicyManagementItemNotes {
	message: string;
	presetId?: string | null;
	/** e.g. 'adopted' | 'diverged' | 'synced' | 'error'. */
	state?: string | null;
	/** The marketplace's id of the policy/profile the note is about. */
	platformPolicyId?: string | null;
	at?: string | null;
}
export function ListConnectionPolicyManagementItemNotesFromJSON(json: any): ListConnectionPolicyManagementItemNotes {
	return ListConnectionPolicyManagementItemNotesFromJSONTyped(json, false);
}
export function ListConnectionPolicyManagementItemNotesFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListConnectionPolicyManagementItemNotes {
	if (json == null) return json;
	return {
		'message': json['message'],
		'presetId': json['presetId'] ?? undefined,
		'state': json['state'] ?? undefined,
		'platformPolicyId': json['platformPolicyId'] ?? undefined,
		'at': json['at'] ?? undefined,
	};
}
export function ListConnectionPolicyManagementItemNotesToJSON(value?: ListConnectionPolicyManagementItemNotes | null): any {
	if (value == null) return value;
	return {
		'message': value.message,
		'presetId': value.presetId,
		'state': value.state,
		'platformPolicyId': value.platformPolicyId,
		'at': value.at,
	};
}
