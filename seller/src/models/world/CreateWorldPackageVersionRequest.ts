import { exists } from '../../runtime.ts';
import { CreateWorldPackageRequestFrom, CreateWorldPackageRequestFromFromJSON, CreateWorldPackageRequestFromToJSON } from './CreateWorldPackageRequestFrom.ts';
export interface CreateWorldPackageVersionRequest {
	notes?: string;
	node?: any | null;
	from?: CreateWorldPackageRequestFrom;
}
export function CreateWorldPackageVersionRequestFromJSON(json: any): CreateWorldPackageVersionRequest {
	return CreateWorldPackageVersionRequestFromJSONTyped(json, false);
}
export function CreateWorldPackageVersionRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPackageVersionRequest {
	if (json == null) return json;
	return {
		'notes': json['notes'] ?? undefined,
		'node': json['node'] ?? undefined,
		'from': !exists(json, 'from') ? undefined : CreateWorldPackageRequestFromFromJSON(json['from']),
	};
}
export function CreateWorldPackageVersionRequestToJSON(value?: CreateWorldPackageVersionRequest | null): any {
	if (value == null) return value;
	return {
		'notes': value.notes,
		'node': value.node,
		'from': CreateWorldPackageRequestFromToJSON(value.from),
	};
}
