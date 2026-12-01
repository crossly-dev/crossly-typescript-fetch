import { exists } from '../../runtime.ts';
import { GetWorldGamePackageVersionResponseDataVersions, GetWorldGamePackageVersionResponseDataVersionsFromJSON, GetWorldGamePackageVersionResponseDataVersionsToJSON } from './GetWorldGamePackageVersionResponseDataVersions.ts';
export interface GetWorldGamePackageVersionResponseData {
	packageId: string;
	slug: string;
	published: boolean;
	unpublishedAt?: Date | null;
	liveVersion?: string | null;
	versions: Array<GetWorldGamePackageVersionResponseDataVersions>;
}
export function GetWorldGamePackageVersionResponseDataFromJSON(json: any): GetWorldGamePackageVersionResponseData {
	return GetWorldGamePackageVersionResponseDataFromJSONTyped(json, false);
}
export function GetWorldGamePackageVersionResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldGamePackageVersionResponseData {
	if (json == null) return json;
	return {
		'packageId': json['packageId'],
		'slug': json['slug'],
		'published': json['published'],
		'unpublishedAt': !exists(json, 'unpublishedAt') ? undefined : (json['unpublishedAt'] === null ? null : new Date(json['unpublishedAt'])),
		'liveVersion': json['liveVersion'] ?? undefined,
		'versions': ((json['versions'] as Array<any>).map(GetWorldGamePackageVersionResponseDataVersionsFromJSON)),
	};
}
export function GetWorldGamePackageVersionResponseDataToJSON(value?: GetWorldGamePackageVersionResponseData | null): any {
	if (value == null) return value;
	return {
		'packageId': value.packageId,
		'slug': value.slug,
		'published': value.published,
		'unpublishedAt': value.unpublishedAt === undefined ? undefined : (value.unpublishedAt === null ? null : value.unpublishedAt.toISOString()),
		'liveVersion': value.liveVersion,
		'versions': ((value.versions as Array<any>).map(GetWorldGamePackageVersionResponseDataVersionsToJSON)),
	};
}
