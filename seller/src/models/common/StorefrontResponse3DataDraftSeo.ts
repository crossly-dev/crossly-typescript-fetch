import { exists, mapValues } from '../../runtime.ts';
export interface StorefrontResponse3DataDraftSeo {
  title: string;
  description: string;
  ogImageUrl?: string | null;
  faviconUrl?: string | null;
}

export function StorefrontResponse3DataDraftSeoFromJSON(json: any): StorefrontResponse3DataDraftSeo {
  return StorefrontResponse3DataDraftSeoFromJSONTyped(json, false);
}

export function StorefrontResponse3DataDraftSeoFromJSONTyped(json: any, ignoreDiscriminator: boolean): StorefrontResponse3DataDraftSeo {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'title': json['title'],
    'description': json['description'],
    'ogImageUrl': !exists(json, 'ogImageUrl') ? undefined : json['ogImageUrl'],
    'faviconUrl': !exists(json, 'faviconUrl') ? undefined : json['faviconUrl'],
  };
}

export function StorefrontResponse3DataDraftSeoToJSON(value?: StorefrontResponse3DataDraftSeo | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'title': value.title,
    'description': value.description,
    'ogImageUrl': value.ogImageUrl,
    'faviconUrl': value.faviconUrl,
  };
}

