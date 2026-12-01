import { exists, mapValues } from '../../runtime.ts';
export interface ListLookbooksItem {
  id: string;
  slug: string;
  title: string;
  description?: string | null;
  coverImageUrl?: string | null;
  isPublished: boolean;
  designVersion: number;
  designUpdatedAt?: Date | null;
  updatedAt: Date;
  itemCount: number;
}

export function ListLookbooksItemFromJSON(json: any): ListLookbooksItem {
  return ListLookbooksItemFromJSONTyped(json, false);
}

export function ListLookbooksItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListLookbooksItem {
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
    'designVersion': json['designVersion'],
    'designUpdatedAt': !exists(json, 'designUpdatedAt') ? undefined : (json['designUpdatedAt'] === null ? null : new Date(json['designUpdatedAt'])),
    'updatedAt': (new Date(json['updatedAt'])),
    'itemCount': json['itemCount'],
  };
}

export function ListLookbooksItemToJSON(value?: ListLookbooksItem | null): any {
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
    'designVersion': value.designVersion,
    'designUpdatedAt': value.designUpdatedAt === undefined ? undefined : (value.designUpdatedAt === null ? null : value.designUpdatedAt.toISOString()),
    'updatedAt': (value.updatedAt.toISOString()),
    'itemCount': value.itemCount,
  };
}

