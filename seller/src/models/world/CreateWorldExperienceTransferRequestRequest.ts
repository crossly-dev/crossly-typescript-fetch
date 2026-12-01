export interface CreateWorldExperienceTransferRequestRequest {
	to: string;
	note?: string;
}
export function CreateWorldExperienceTransferRequestRequestFromJSON(json: any): CreateWorldExperienceTransferRequestRequest {
	return CreateWorldExperienceTransferRequestRequestFromJSONTyped(json, false);
}
export function CreateWorldExperienceTransferRequestRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceTransferRequestRequest {
	if (json == null) return json;
	return {
		'to': json['to'],
		'note': json['note'] ?? undefined,
	};
}
export function CreateWorldExperienceTransferRequestRequestToJSON(value?: CreateWorldExperienceTransferRequestRequest | null): any {
	if (value == null) return value;
	return {
		'to': value.to,
		'note': value.note,
	};
}
