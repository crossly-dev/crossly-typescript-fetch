import { ListCreatorItemModelsItemReport, ListCreatorItemModelsItemReportFromJSON, ListCreatorItemModelsItemReportToJSON } from '../creator/ListCreatorItemModelsItemReport.ts';
export interface ListWorldExperienceAssetsItem {
	id: string;
	name: string;
	sha256: string;
	meshPath: string;
	lodPath?: string | null;
	/** A URL the caller can load now: the plain path once reviewed, else a short-lived signed one. */
	previewUrl: string;
	lodPreviewUrl?: string | null;
	bytes: number;
	triangles: number;
	lodTriangles?: number | null;
	meshSize: Array<number>;
	hullPoints: number;
	/** pending = only you and your team see it until a reviewed publish uses it. */
	moderation: ListWorldExperienceAssetsItemModerationEnum;
	report: ListCreatorItemModelsItemReport;
	createdAt: string;
}
export enum ListWorldExperienceAssetsItemModerationEnum {
	Pending = 'pending',
	Approved = 'approved'
}
export function ListWorldExperienceAssetsItemFromJSON(json: any): ListWorldExperienceAssetsItem {
	return ListWorldExperienceAssetsItemFromJSONTyped(json, false);
}
export function ListWorldExperienceAssetsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldExperienceAssetsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'sha256': json['sha256'],
		'meshPath': json['meshPath'],
		'lodPath': json['lodPath'] ?? undefined,
		'previewUrl': json['previewUrl'],
		'lodPreviewUrl': json['lodPreviewUrl'] ?? undefined,
		'bytes': json['bytes'],
		'triangles': json['triangles'],
		'lodTriangles': json['lodTriangles'] ?? undefined,
		'meshSize': json['meshSize'],
		'hullPoints': json['hullPoints'],
		'moderation': json['moderation'],
		'report': ListCreatorItemModelsItemReportFromJSON(json['report']),
		'createdAt': json['createdAt'],
	};
}
export function ListWorldExperienceAssetsItemToJSON(value?: ListWorldExperienceAssetsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'sha256': value.sha256,
		'meshPath': value.meshPath,
		'lodPath': value.lodPath,
		'previewUrl': value.previewUrl,
		'lodPreviewUrl': value.lodPreviewUrl,
		'bytes': value.bytes,
		'triangles': value.triangles,
		'lodTriangles': value.lodTriangles,
		'meshSize': value.meshSize,
		'hullPoints': value.hullPoints,
		'moderation': value.moderation,
		'report': ListCreatorItemModelsItemReportToJSON(value.report),
		'createdAt': value.createdAt,
	};
}
