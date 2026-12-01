import { exists } from '../../runtime.ts';
export interface CreateSpatialSceneInviteResponseData {
	id: string;
	code: string;
	expiresAt?: Date | null;
}
export function CreateSpatialSceneInviteResponseDataFromJSON(json: any): CreateSpatialSceneInviteResponseData {
	return CreateSpatialSceneInviteResponseDataFromJSONTyped(json, false);
}
export function CreateSpatialSceneInviteResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateSpatialSceneInviteResponseData {
	if (json == null) return json;
	return {
		'id': json['id'],
		'code': json['code'],
		'expiresAt': !exists(json, 'expiresAt') ? undefined : (json['expiresAt'] === null ? null : new Date(json['expiresAt'])),
	};
}
export function CreateSpatialSceneInviteResponseDataToJSON(value?: CreateSpatialSceneInviteResponseData | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'code': value.code,
		'expiresAt': value.expiresAt === undefined ? undefined : (value.expiresAt === null ? null : value.expiresAt.toISOString()),
	};
}
