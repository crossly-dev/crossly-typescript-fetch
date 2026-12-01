export interface CreateWorldExperienceCollaboratorRequest {
	handle: string;
	role: CreateWorldExperienceCollaboratorRequestRoleEnum;
}
export enum CreateWorldExperienceCollaboratorRequestRoleEnum {
	Editor = 'editor',
	Admin = 'admin',
	Scripter = 'scripter',
	Builder = 'builder',
	Tester = 'tester',
	Analyst = 'analyst'
}
export function CreateWorldExperienceCollaboratorRequestFromJSON(json: any): CreateWorldExperienceCollaboratorRequest {
	return CreateWorldExperienceCollaboratorRequestFromJSONTyped(json, false);
}
export function CreateWorldExperienceCollaboratorRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceCollaboratorRequest {
	if (json == null) return json;
	return {
		'handle': json['handle'],
		'role': json['role'],
	};
}
export function CreateWorldExperienceCollaboratorRequestToJSON(value?: CreateWorldExperienceCollaboratorRequest | null): any {
	if (value == null) return value;
	return {
		'handle': value.handle,
		'role': value.role,
	};
}
