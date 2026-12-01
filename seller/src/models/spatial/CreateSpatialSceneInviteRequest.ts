export interface CreateSpatialSceneInviteRequest {
	role?: CreateSpatialSceneInviteRequestRoleEnum;
	/** Null means it never expires — a deliberate choice, not a default. */
	expiresInHours?: number | null;
}
export enum CreateSpatialSceneInviteRequestRoleEnum {
	Staff = 'staff',
	Visitor = 'visitor'
}
export function CreateSpatialSceneInviteRequestFromJSON(json: any): CreateSpatialSceneInviteRequest {
	return CreateSpatialSceneInviteRequestFromJSONTyped(json, false);
}
export function CreateSpatialSceneInviteRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialSceneInviteRequest {
	if (json == null) return json;
	return {
		'role': json['role'] ?? undefined,
		'expiresInHours': json['expiresInHours'] ?? undefined,
	};
}
export function CreateSpatialSceneInviteRequestToJSON(value?: CreateSpatialSceneInviteRequest | null): any {
	if (value == null) return value;
	return {
		'role': value.role,
		'expiresInHours': value.expiresInHours,
	};
}
