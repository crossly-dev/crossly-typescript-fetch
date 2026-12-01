import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateWorldExperienceGalleryRoleItemExternal,
  UpdateWorldExperienceGalleryRoleItemExternalFromJSON,
  UpdateWorldExperienceGalleryRoleItemExternalFromJSONTyped,
  UpdateWorldExperienceGalleryRoleItemExternalToJSON,
} from './UpdateWorldExperienceGalleryRoleItemExternal.ts';

export interface UpdateWorldExperienceGalleryRoleItem {
  status: UpdateWorldExperienceGalleryRoleItemStatusEnum;
  position: number;
  reviewNote?: string | null;
  bytes: number;
  submittedAt: string;
  decidedAt?: string | null;
  id: string;
  kind: UpdateWorldExperienceGalleryRoleItemKindEnum;
  /**
   * The file on Crossly's CDN.
   */
  url: string;
  /**
   * A video's still (null: none; show the game's art).
   */
  posterUrl?: string | null;
  caption: string;
  /**
   * Where it shows (1176): the gallery, or the game's icon / thumbnail / trailer (@crosslister/shared/carnival media.ts).
   */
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
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'status': json['status'],
    'position': json['position'],
    'reviewNote': !exists(json, 'reviewNote') ? undefined : json['reviewNote'],
    'bytes': json['bytes'],
    'submittedAt': json['submittedAt'],
    'decidedAt': !exists(json, 'decidedAt') ? undefined : json['decidedAt'],
    'id': json['id'],
    'kind': json['kind'],
    'url': json['url'],
    'posterUrl': !exists(json, 'posterUrl') ? undefined : json['posterUrl'],
    'caption': json['caption'],
    'role': !exists(json, 'role') ? undefined : json['role'],
    'external': !exists(json, 'external') ? undefined : UpdateWorldExperienceGalleryRoleItemExternalFromJSON(json['external']),
  };
}

export function UpdateWorldExperienceGalleryRoleItemToJSON(value?: UpdateWorldExperienceGalleryRoleItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

