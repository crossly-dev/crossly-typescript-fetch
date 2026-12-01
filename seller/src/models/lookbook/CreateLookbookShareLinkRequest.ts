export interface CreateLookbookShareLinkRequest {
	role: CreateLookbookShareLinkRequestRoleEnum;
	label?: string | null;
	ttlHours?: number;
}
export enum CreateLookbookShareLinkRequestRoleEnum {
	View = 'view',
	Comment = 'comment',
	Edit = 'edit'
}
export function CreateLookbookShareLinkRequestFromJSON(json: any): CreateLookbookShareLinkRequest {
	return CreateLookbookShareLinkRequestFromJSONTyped(json, false);
}
export function CreateLookbookShareLinkRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLookbookShareLinkRequest {
	if (json == null) return json;
	return {
		'role': json['role'],
		'label': json['label'] ?? undefined,
		'ttlHours': json['ttlHours'] ?? undefined,
	};
}
export function CreateLookbookShareLinkRequestToJSON(value?: CreateLookbookShareLinkRequest | null): any {
	if (value == null) return value;
	return {
		'role': value.role,
		'label': value.label,
		'ttlHours': value.ttlHours,
	};
}
