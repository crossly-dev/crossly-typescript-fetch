export interface CreateWorldExperienceAssetMeshCheckRequest {
	glbBase64: string;
}
export function CreateWorldExperienceAssetMeshCheckRequestFromJSON(json: any): CreateWorldExperienceAssetMeshCheckRequest {
	return CreateWorldExperienceAssetMeshCheckRequestFromJSONTyped(json, false);
}
export function CreateWorldExperienceAssetMeshCheckRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceAssetMeshCheckRequest {
	if (json == null) return json;
	return {
		'glbBase64': json['glbBase64'],
	};
}
export function CreateWorldExperienceAssetMeshCheckRequestToJSON(value?: CreateWorldExperienceAssetMeshCheckRequest | null): any {
	if (value == null) return value;
	return {
		'glbBase64': value.glbBase64,
	};
}
