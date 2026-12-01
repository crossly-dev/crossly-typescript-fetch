import { exists } from '../../runtime.ts';
import { CreateWorldGamePackageCheckResponseDataFits, CreateWorldGamePackageCheckResponseDataFitsFromJSON, CreateWorldGamePackageCheckResponseDataFitsToJSON } from './CreateWorldGamePackageCheckResponseDataFits.ts';
import { CreateWorldGamePackageCheckResponseDataManifest, CreateWorldGamePackageCheckResponseDataManifestFromJSON, CreateWorldGamePackageCheckResponseDataManifestToJSON } from './CreateWorldGamePackageCheckResponseDataManifest.ts';
import { PathMessage, PathMessageFromJSON, PathMessageToJSON } from '../common/PathMessage.ts';
export interface CreateWorldGamePackageCheckResponseData {
	ok: boolean;
	issues: Array<PathMessage>;
	fits: CreateWorldGamePackageCheckResponseDataFits;
	totalBytes: number;
	manifest?: CreateWorldGamePackageCheckResponseDataManifest | null;
}
export function CreateWorldGamePackageCheckResponseDataFromJSON(json: any): CreateWorldGamePackageCheckResponseData {
	return CreateWorldGamePackageCheckResponseDataFromJSONTyped(json, false);
}
export function CreateWorldGamePackageCheckResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGamePackageCheckResponseData {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'issues': ((json['issues'] as Array<any>).map(PathMessageFromJSON)),
		'fits': CreateWorldGamePackageCheckResponseDataFitsFromJSON(json['fits']),
		'totalBytes': json['totalBytes'],
		'manifest': !exists(json, 'manifest') ? undefined : CreateWorldGamePackageCheckResponseDataManifestFromJSON(json['manifest']),
	};
}
export function CreateWorldGamePackageCheckResponseDataToJSON(value?: CreateWorldGamePackageCheckResponseData | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'issues': ((value.issues as Array<any>).map(PathMessageToJSON)),
		'fits': CreateWorldGamePackageCheckResponseDataFitsToJSON(value.fits),
		'totalBytes': value.totalBytes,
		'manifest': CreateWorldGamePackageCheckResponseDataManifestToJSON(value.manifest),
	};
}
