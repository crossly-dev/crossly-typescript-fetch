export interface CreatePassportTagRequest {
	tagUid: string;
	locked?: boolean;
	written?: boolean;
}
export function CreatePassportTagRequestFromJSON(json: any): CreatePassportTagRequest {
	return CreatePassportTagRequestFromJSONTyped(json, false);
}
export function CreatePassportTagRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePassportTagRequest {
	if (json == null) return json;
	return {
		'tagUid': json['tagUid'],
		'locked': json['locked'] ?? undefined,
		'written': json['written'] ?? undefined,
	};
}
export function CreatePassportTagRequestToJSON(value?: CreatePassportTagRequest | null): any {
	if (value == null) return value;
	return {
		'tagUid': value.tagUid,
		'locked': value.locked,
		'written': value.written,
	};
}
