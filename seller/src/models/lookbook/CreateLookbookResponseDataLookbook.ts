import { exists, mapValues } from '../../runtime.ts';
export interface CreateLookbookResponseDataLookbook {
  id: string;
  slug: string;
  title: string;
  description?: string | null;
  coverImageUrl?: string | null;
  isPublished: boolean;
  publicUrl: string;
}

export function CreateLookbookResponseDataLookbookFromJSON(json: any): CreateLookbookResponseDataLookbook {
  return CreateLookbookResponseDataLookbookFromJSONTyped(json, false);
}

export function CreateLookbookResponseDataLookbookFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateLookbookResponseDataLookbook {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'slug': json['slug'],
    'title': json['title'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'coverImageUrl': !exists(json, 'coverImageUrl') ? undefined : json['coverImageUrl'],
    'isPublished': json['isPublished'],
    'publicUrl': json['publicUrl'],
  };
}

export function CreateLookbookResponseDataLookbookToJSON(value?: CreateLookbookResponseDataLookbook | null): any {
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
    'description': value.description,
    'coverImageUrl': value.coverImageUrl,
    'isPublished': value.isPublished,
    'publicUrl': value.publicUrl,
  };
}

