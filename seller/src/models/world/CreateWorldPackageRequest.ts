import { exists } from '../../runtime.ts';
import { CreateWorldPackageRequestFrom, CreateWorldPackageRequestFromFromJSON, CreateWorldPackageRequestFromToJSON } from './CreateWorldPackageRequestFrom.ts';
export interface CreateWorldPackageRequest {
	name: string;
	description?: string;
	notes?: string;
	node?: any | null;
	from?: CreateWorldPackageRequestFrom;
}
export function CreateWorldPackageRequestFromJSON(json: any): CreateWorldPackageRequest {
	return CreateWorldPackageRequestFromJSONTyped(json, false);
}
export function CreateWorldPackageRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPackageRequest {
	if (json == null) return json;
	return {
		'name': json['name'],
		'description': json['description'] ?? undefined,
		'notes': json['notes'] ?? undefined,
		'node': json['node'] ?? undefined,
		'from': !exists(json, 'from') ? undefined : CreateWorldPackageRequestFromFromJSON(json['from']),
	};
}
export function CreateWorldPackageRequestToJSON(value?: CreateWorldPackageRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'description': value.description,
		'notes': value.notes,
		'node': value.node,
		'from': CreateWorldPackageRequestFromToJSON(value.from),
	};
}
