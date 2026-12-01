export interface CreateSpatialSceneGrantRequest {
	userId: string;
	role?: CreateSpatialSceneGrantRequestRoleEnum;
}
export enum CreateSpatialSceneGrantRequestRoleEnum {
	Staff = 'staff',
	Visitor = 'visitor'
}
export function CreateSpatialSceneGrantRequestFromJSON(json: any): CreateSpatialSceneGrantRequest {
	return CreateSpatialSceneGrantRequestFromJSONTyped(json, false);
}
export function CreateSpatialSceneGrantRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialSceneGrantRequest {
	if (json == null) return json;
	return {
		'userId': json['userId'],
		'role': json['role'] ?? undefined,
	};
}
export function CreateSpatialSceneGrantRequestToJSON(value?: CreateSpatialSceneGrantRequest | null): any {
	if (value == null) return value;
	return {
		'userId': value.userId,
		'role': value.role,
	};
}
