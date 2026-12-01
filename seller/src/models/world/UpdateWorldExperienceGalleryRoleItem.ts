import { exists } from '../../runtime.ts';
import { UpdateWorldExperienceGalleryRoleItemExternal, UpdateWorldExperienceGalleryRoleItemExternalFromJSON, UpdateWorldExperienceGalleryRoleItemExternalToJSON } from './UpdateWorldExperienceGalleryRoleItemExternal.ts';
export interface UpdateWorldExperienceGalleryRoleItem {
	status: UpdateWorldExperienceGalleryRoleItemStatusEnum;
	position: number;
	reviewNote?: string | null;
	bytes: number;
	submittedAt: string;
	decidedAt?: string | null;
	id: string;
	kind: UpdateWorldExperienceGalleryRoleItemKindEnum;
	/** The file on Crossly's CDN. */
	url: string;
	/** A video's still (null: none; show the game's art). */
	posterUrl?: string | null;
	caption: string;
	/** Where it shows (1176): the gallery, or the game's icon / thumbnail / trailer (@crosslister/shared/carnival media.ts). */
	role?: UpdateWorldExperienceGalleryRoleItemRoleEnum;
	external?: UpdateWorldExperienceGalleryRoleItemExternal | null;
}
export enum UpdateWorldExperienceGalleryRoleItemStatusEnum {
	Pending = 'pending',
	Rejected = 'rejected',
	Approved = 'approved'
}/**
*/
export enum UpdateWorldExperienceGalleryRoleItemKindEnum {
	Image = 'image',
	Video = 'video'
}/**
*/
export enum UpdateWorldExperienceGalleryRoleItemRoleEnum {
	Trailer = 'trailer',
	Thumbnail = 'thumbnail',
	Icon = 'icon',
	Gallery = 'gallery'
}
export function UpdateWorldExperienceGalleryRoleItemFromJSON(json: any): UpdateWorldExperienceGalleryRoleItem {
	return UpdateWorldExperienceGalleryRoleItemFromJSONTyped(json, false);
}
export function UpdateWorldExperienceGalleryRoleItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateWorldExperienceGalleryRoleItem {
	if (json == null) return json;
	return {
		'status': json['status'],
		'position': json['position'],
		'reviewNote': json['reviewNote'] ?? undefined,
		'bytes': json['bytes'],
		'submittedAt': json['submittedAt'],
		'decidedAt': json['decidedAt'] ?? undefined,
		'id': json['id'],
		'kind': json['kind'],
		'url': json['url'],
		'posterUrl': json['posterUrl'] ?? undefined,
		'caption': json['caption'],
		'role': json['role'] ?? undefined,
		'external': !exists(json, 'external') ? undefined : UpdateWorldExperienceGalleryRoleItemExternalFromJSON(json['external']),
	};
}
export function UpdateWorldExperienceGalleryRoleItemToJSON(value?: UpdateWorldExperienceGalleryRoleItem | null): any {
	if (value == null) return value;
	return {
		'status': value.status,
		'position': value.position,
		'reviewNote': value.reviewNote,
		'bytes': value.bytes,
		'submittedAt': value.submittedAt,
		'decidedAt': value.decidedAt,
		'id': value.id,
		'kind': value.kind,
		'url': value.url,
		'posterUrl': value.posterUrl,
		'caption': value.caption,
		'role': value.role,
		'external': UpdateWorldExperienceGalleryRoleItemExternalToJSON(value.external),
	};
}
