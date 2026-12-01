import { exists, mapValues } from '../../runtime.ts';
export interface StorefrontResponse3DataDraftPages {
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
  seo?: { [key: string]: any; } | null;
  sections: Array<any>;
}

export function StorefrontResponse3DataDraftPagesFromJSON(json: any): StorefrontResponse3DataDraftPages {
  return StorefrontResponse3DataDraftPagesFromJSONTyped(json, false);
}

export function StorefrontResponse3DataDraftPagesFromJSONTyped(json: any, ignoreDiscriminator: boolean): StorefrontResponse3DataDraftPages {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'slug': json['slug'],
    'title': json['title'],
    'visible': json['visible'],
    'seo': !exists(json, 'seo') ? undefined : json['seo'],
    'sections': json['sections'],
  };
}

export function StorefrontResponse3DataDraftPagesToJSON(value?: StorefrontResponse3DataDraftPages | null): any {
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
    'seo': value.seo,
    'sections': value.sections,
  };
}

