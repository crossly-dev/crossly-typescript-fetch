import { exists } from '../../runtime.ts';
export interface ListTcgCreatorMineItemVersions {
	version: number;
	semver: string;
	status: string;
	reviewNote?: string | null;
	createdAt: Date;
	reviewedAt?: Date | null;
}
export function ListTcgCreatorMineItemVersionsFromJSON(json: any): ListTcgCreatorMineItemVersions {
	return ListTcgCreatorMineItemVersionsFromJSONTyped(json, false);
}
export function ListTcgCreatorMineItemVersionsFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListTcgCreatorMineItemVersions {
	if (json == null) return json;
	return {
		'version': json['version'],
		'semver': json['semver'],
		'status': json['status'],
		'reviewNote': json['reviewNote'] ?? undefined,
		'createdAt': (new Date(json['createdAt'])),
		'reviewedAt': !exists(json, 'reviewedAt') ? undefined : (json['reviewedAt'] === null ? null : new Date(json['reviewedAt'])),
	};
}
export function ListTcgCreatorMineItemVersionsToJSON(value?: ListTcgCreatorMineItemVersions | null): any {
	if (value == null) return value;
	return {
		'version': value.version,
		'semver': value.semver,
		'status': value.status,
		'reviewNote': value.reviewNote,
		'createdAt': (value.createdAt.toISOString()),
		'reviewedAt': value.reviewedAt === undefined ? undefined : (value.reviewedAt === null ? null : value.reviewedAt.toISOString()),
	};
}
