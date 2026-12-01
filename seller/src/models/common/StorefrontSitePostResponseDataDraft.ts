import { exists, mapValues } from '../../runtime.ts';
import {
  TitleDescription,
  TitleDescriptionFromJSON,
  TitleDescriptionFromJSONTyped,
  TitleDescriptionToJSON,
} from './TitleDescription.ts';

export interface StorefrontSitePostResponseDataDraft {
  title: string;
  excerpt: string;
  coverImageUrl?: string | null;
  tags: Array<string>;
  seo?: TitleDescription | null;
  sections: Array<any>;
}

export function StorefrontSitePostResponseDataDraftFromJSON(json: any): StorefrontSitePostResponseDataDraft {
  return StorefrontSitePostResponseDataDraftFromJSONTyped(json, false);
}

export function StorefrontSitePostResponseDataDraftFromJSONTyped(json: any, ignoreDiscriminator: boolean): StorefrontSitePostResponseDataDraft {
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

export function StorefrontSitePostResponseDataDraftToJSON(value?: StorefrontSitePostResponseDataDraft | null): any {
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

