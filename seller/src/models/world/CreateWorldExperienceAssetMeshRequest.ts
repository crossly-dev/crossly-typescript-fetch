export interface CreateWorldExperienceAssetMeshRequest {
	glbBase64: string;
	name?: string;
	fileName?: string;
	collision?: CreateWorldExperienceAssetMeshRequestCollisionEnum;
	/** Insert into this place server-side (through its co-editing session). */
	placeId?: string;
	/** Parent node id in that place (default Workspace). */
	parentId?: string;
	position?: Array<number>;
}
export enum CreateWorldExperienceAssetMeshRequestCollisionEnum {
	Box = 'Box',
	Hull = 'Hull'
}
export function CreateWorldExperienceAssetMeshRequestFromJSON(json: any): CreateWorldExperienceAssetMeshRequest {
	return CreateWorldExperienceAssetMeshRequestFromJSONTyped(json, false);
}
export function CreateWorldExperienceAssetMeshRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceAssetMeshRequest {
	if (json == null) return json;
	return {
		'glbBase64': json['glbBase64'],
		'name': json['name'] ?? undefined,
		'fileName': json['fileName'] ?? undefined,
		'collision': json['collision'] ?? undefined,
		'placeId': json['placeId'] ?? undefined,
		'parentId': json['parentId'] ?? undefined,
		'position': json['position'] ?? undefined,
	};
}
export function CreateWorldExperienceAssetMeshRequestToJSON(value?: CreateWorldExperienceAssetMeshRequest | null): any {
	if (value == null) return value;
	return {
		'glbBase64': value.glbBase64,
		'name': value.name,
		'fileName': value.fileName,
		'collision': value.collision,
		'placeId': value.placeId,
		'parentId': value.parentId,
		'position': value.position,
	};
}
