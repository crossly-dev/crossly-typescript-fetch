export interface CreateWorldExperienceCollaboratorResponseData {
	userId: string;
	handle?: string | null;
	displayName?: string | null;
	avatarUrl?: string | null;
	role: CreateWorldExperienceCollaboratorResponseDataRoleEnum;
	status: CreateWorldExperienceCollaboratorResponseDataStatusEnum;
	invitedAt?: string | null;
	acceptedAt?: string | null;
}
export enum CreateWorldExperienceCollaboratorResponseDataRoleEnum {
	Owner = 'owner',
	Editor = 'editor',
	Admin = 'admin',
	Scripter = 'scripter',
	Builder = 'builder',
	Tester = 'tester',
	Analyst = 'analyst'
}/**
*/
export enum CreateWorldExperienceCollaboratorResponseDataStatusEnum {
	Active = 'active',
	Invited = 'invited'
}
export function CreateWorldExperienceCollaboratorResponseDataFromJSON(json: any): CreateWorldExperienceCollaboratorResponseData {
	return CreateWorldExperienceCollaboratorResponseDataFromJSONTyped(json, false);
}
export function CreateWorldExperienceCollaboratorResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceCollaboratorResponseData {
	if (json == null) return json;
	return {
		'userId': json['userId'],
		'handle': json['handle'] ?? undefined,
		'displayName': json['displayName'] ?? undefined,
		'avatarUrl': json['avatarUrl'] ?? undefined,
		'role': json['role'],
		'status': json['status'],
		'invitedAt': json['invitedAt'] ?? undefined,
		'acceptedAt': json['acceptedAt'] ?? undefined,
	};
}
export function CreateWorldExperienceCollaboratorResponseDataToJSON(value?: CreateWorldExperienceCollaboratorResponseData | null): any {
	if (value == null) return value;
	return {
		'userId': value.userId,
		'handle': value.handle,
		'displayName': value.displayName,
		'avatarUrl': value.avatarUrl,
		'role': value.role,
		'status': value.status,
		'invitedAt': value.invitedAt,
		'acceptedAt': value.acceptedAt,
	};
}
