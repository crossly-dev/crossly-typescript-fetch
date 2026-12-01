import { exists } from '../../runtime.ts';
export interface GetCustomerNoteResponse {
	notes?: string;
	updatedAt?: Date | null;
}
export function GetCustomerNoteResponseFromJSON(json: any): GetCustomerNoteResponse {
	return GetCustomerNoteResponseFromJSONTyped(json, false);
}
export function GetCustomerNoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCustomerNoteResponse {
	if (json == null) return json;
	return {
		'notes': json['notes'] ?? undefined,
		'updatedAt': !exists(json, 'updatedAt') ? undefined : (json['updatedAt'] === null ? null : new Date(json['updatedAt'])),
	};
}
export function GetCustomerNoteResponseToJSON(value?: GetCustomerNoteResponse | null): any {
	if (value == null) return value;
	return {
		'notes': value.notes,
		'updatedAt': value.updatedAt === undefined ? undefined : (value.updatedAt === null ? null : value.updatedAt.toISOString()),
	};
}
