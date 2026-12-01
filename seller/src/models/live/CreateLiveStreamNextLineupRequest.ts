export interface CreateLiveStreamNextLineupRequest {
	vaultItemId: string;
}
export function CreateLiveStreamNextLineupRequestFromJSON(json: any): CreateLiveStreamNextLineupRequest {
	return CreateLiveStreamNextLineupRequestFromJSONTyped(json, false);
}
export function CreateLiveStreamNextLineupRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLiveStreamNextLineupRequest {
	if (json == null) return json;
	return {
		'vaultItemId': json['vaultItemId'],
	};
}
export function CreateLiveStreamNextLineupRequestToJSON(value?: CreateLiveStreamNextLineupRequest | null): any {
	if (value == null) return value;
	return {
		'vaultItemId': value.vaultItemId,
	};
}
