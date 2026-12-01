import { exists, mapValues } from '../../runtime.ts';
import {
  StorefrontSitePostResponseDataDraft,
  StorefrontSitePostResponseDataDraftFromJSON,
  StorefrontSitePostResponseDataDraftFromJSONTyped,
  StorefrontSitePostResponseDataDraftToJSON,
} from './StorefrontSitePostResponseDataDraft.ts';
import {
  StorefrontSitePostResponseDataPublished,
  StorefrontSitePostResponseDataPublishedFromJSON,
  StorefrontSitePostResponseDataPublishedFromJSONTyped,
  StorefrontSitePostResponseDataPublishedToJSON,
} from './StorefrontSitePostResponseDataPublished.ts';

export interface StorefrontSitePostResponseData {
  id: string;
  slug: string;
  status: StorefrontSitePostResponseDataStatusEnum;
  draft: StorefrontSitePostResponseDataDraft;
  published?: StorefrontSitePostResponseDataPublished | null;
  publishedAt?: string | null;
  createdAt: string;
  updatedAt: string;
  /**
   * The draft differs from what is live.
   */
  hasUnpublishedChanges: boolean;
}

export enum StorefrontSitePostResponseDataStatusEnum {
  Draft = 'draft',
  Published = 'published'
}

export function StorefrontSitePostResponseDataFromJSON(json: any): StorefrontSitePostResponseData {
  return StorefrontSitePostResponseDataFromJSONTyped(json, false);
}

export function StorefrontSitePostResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): StorefrontSitePostResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'slug': json['slug'],
    'status': json['status'],
    'draft': StorefrontSitePostResponseDataDraftFromJSON(json['draft']),
    'published': !exists(json, 'published') ? undefined : StorefrontSitePostResponseDataPublishedFromJSON(json['published']),
    'publishedAt': !exists(json, 'publishedAt') ? undefined : json['publishedAt'],
    'createdAt': json['createdAt'],
    'updatedAt': json['updatedAt'],
    'hasUnpublishedChanges': json['hasUnpublishedChanges'],
  };
}

export function StorefrontSitePostResponseDataToJSON(value?: StorefrontSitePostResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'slug': value.slug,
    'status': value.status,
    'draft': StorefrontSitePostResponseDataDraftToJSON(value.draft),
    'published': StorefrontSitePostResponseDataPublishedToJSON(value.published),
    'publishedAt': value.publishedAt,
    'createdAt': value.createdAt,
    'updatedAt': value.updatedAt,
    'hasUnpublishedChanges': value.hasUnpublishedChanges,
  };
}

