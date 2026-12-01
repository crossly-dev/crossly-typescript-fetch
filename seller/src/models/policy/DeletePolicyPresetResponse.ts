export interface DeletePolicyPresetResponse {
	ok: boolean;
	reassignedListings: number;
	promotedId?: string | null;
}
export function DeletePolicyPresetResponseFromJSON(json: any): DeletePolicyPresetResponse {
	return DeletePolicyPresetResponseFromJSONTyped(json, false);
}
export function DeletePolicyPresetResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): DeletePolicyPresetResponse {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'reassignedListings': json['reassignedListings'],
		'promotedId': json['promotedId'] ?? undefined,
	};
}
export function DeletePolicyPresetResponseToJSON(value?: DeletePolicyPresetResponse | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'reassignedListings': value.reassignedListings,
		'promotedId': value.promotedId,
	};
}
