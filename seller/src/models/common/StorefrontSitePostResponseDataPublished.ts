import { exists, mapValues } from '../../runtime.ts';
import {
  TitleDescription,
  TitleDescriptionFromJSON,
  TitleDescriptionFromJSONTyped,
  TitleDescriptionToJSON,
} from './TitleDescription.ts';

/**
 * What buyers see; null until the first Publish. Kept after Unpublish (status says it is down).
 */
export interface StorefrontSitePostResponseDataPublished {
  title: string;
  excerpt: string;
  coverImageUrl?: string | null;
  tags: Array<string>;
  seo?: TitleDescription | null;
  sections: Array<any>;
}

export function StorefrontSitePostResponseDataPublishedFromJSON(json: any): StorefrontSitePostResponseDataPublished {
  return StorefrontSitePostResponseDataPublishedFromJSONTyped(json, false);
}

export function StorefrontSitePostResponseDataPublishedFromJSONTyped(json: any, ignoreDiscriminator: boolean): StorefrontSitePostResponseDataPublished {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': json['title'],
    'excerpt': json['excerpt'],
    'coverImageUrl': !exists(json, 'coverImageUrl') ? undefined : json['coverImageUrl'],
    'tags': json['tags'],
    'seo': !exists(json, 'seo') ? undefined : TitleDescriptionFromJSON(json['seo']),
    'sections': json['sections'],
  };
}

export function StorefrontSitePostResponseDataPublishedToJSON(value?: StorefrontSitePostResponseDataPublished | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'excerpt': value.excerpt,
    'coverImageUrl': value.coverImageUrl,
    'tags': value.tags,
    'seo': TitleDescriptionToJSON(value.seo),
    'sections': value.sections,
  };
}

