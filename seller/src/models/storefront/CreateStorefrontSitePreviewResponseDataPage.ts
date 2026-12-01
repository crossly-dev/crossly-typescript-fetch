import { exists, mapValues } from '../../runtime.ts';
import {
  TitleDescription,
  TitleDescriptionFromJSON,
  TitleDescriptionFromJSONTyped,
  TitleDescriptionToJSON,
} from '../common/TitleDescription.ts';

/**
 * The page asked for.
 */
export interface CreateStorefrontSitePreviewResponseDataPage {
  id: string;
  /**
   * '' = the home page (always present, first). Others: lowercase-kebab, served at /p/:slug.
   */
  slug: string;
  title: string;
  /**
   * In the header nav automatically when no nav is set.
   */
  visible: boolean;
  seo?: TitleDescription | null;
  sections: Array<any>;
}

export function CreateStorefrontSitePreviewResponseDataPageFromJSON(json: any): CreateStorefrontSitePreviewResponseDataPage {
  return CreateStorefrontSitePreviewResponseDataPageFromJSONTyped(json, false);
}

export function CreateStorefrontSitePreviewResponseDataPageFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontSitePreviewResponseDataPage {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'slug': json['slug'],
    'title': json['title'],
    'visible': json['visible'],
    'seo': !exists(json, 'seo') ? undefined : TitleDescriptionFromJSON(json['seo']),
    'sections': json['sections'],
  };
}

export function CreateStorefrontSitePreviewResponseDataPageToJSON(value?: CreateStorefrontSitePreviewResponseDataPage | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'slug': value.slug,
    'title': value.title,
    'visible': value.visible,
    'seo': TitleDescriptionToJSON(value.seo),
    'sections': value.sections,
  };
}

