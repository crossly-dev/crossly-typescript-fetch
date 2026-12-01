export interface CreateCreatorCreationSubmitRequest {
	previewImageUrl?: string;
}
export function CreateCreatorCreationSubmitRequestFromJSON(json: any): CreateCreatorCreationSubmitRequest {
	return CreateCreatorCreationSubmitRequestFromJSONTyped(json, false);
}
export function CreateCreatorCreationSubmitRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCreatorCreationSubmitRequest {
	if (json == null) return json;
	return {
		'previewImageUrl': json['previewImageUrl'] ?? undefined,
	};
}
export function CreateCreatorCreationSubmitRequestToJSON(value?: CreateCreatorCreationSubmitRequest | null): any {
	if (value == null) return value;
	return {
		'previewImageUrl': value.previewImageUrl,
	};
}
