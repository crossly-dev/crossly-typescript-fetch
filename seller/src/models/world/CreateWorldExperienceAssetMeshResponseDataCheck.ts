import { CreateWorldExperienceAssetMeshResponseDataAssetReport, CreateWorldExperienceAssetMeshResponseDataAssetReportFromJSON, CreateWorldExperienceAssetMeshResponseDataAssetReportToJSON } from './CreateWorldExperienceAssetMeshResponseDataAssetReport.ts';
export interface CreateWorldExperienceAssetMeshResponseDataCheck {
	report: CreateWorldExperienceAssetMeshResponseDataAssetReport;
	ok: boolean;
	errors: Array<string>;
	fixes: Array<string>;
	makesLod: boolean;
	meshSize?: Array<number> | null;
	hullPoints: number;
}
export function CreateWorldExperienceAssetMeshResponseDataCheckFromJSON(json: any): CreateWorldExperienceAssetMeshResponseDataCheck {
	return CreateWorldExperienceAssetMeshResponseDataCheckFromJSONTyped(json, false);
}
export function CreateWorldExperienceAssetMeshResponseDataCheckFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldExperienceAssetMeshResponseDataCheck {
	if (json == null) return json;
	return {
		'report': CreateWorldExperienceAssetMeshResponseDataAssetReportFromJSON(json['report']),
		'ok': json['ok'],
		'errors': json['errors'],
		'fixes': json['fixes'],
		'makesLod': json['makesLod'],
		'meshSize': json['meshSize'] ?? undefined,
		'hullPoints': json['hullPoints'],
	};
}
export function CreateWorldExperienceAssetMeshResponseDataCheckToJSON(value?: CreateWorldExperienceAssetMeshResponseDataCheck | null): any {
	if (value == null) return value;
	return {
		'report': CreateWorldExperienceAssetMeshResponseDataAssetReportToJSON(value.report),
		'ok': value.ok,
		'errors': value.errors,
		'fixes': value.fixes,
		'makesLod': value.makesLod,
		'meshSize': value.meshSize,
		'hullPoints': value.hullPoints,
	};
}
