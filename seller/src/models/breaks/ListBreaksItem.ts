import { exists, mapValues } from '../../runtime.ts';
export interface ListBreaksItem {
  id: string;
  title: string;
  format: string;
  status: string;
  slug: string;
  createdAt: Date;
  spots: number;
  paid: number;
}

export function ListBreaksItemFromJSON(json: any): ListBreaksItem {
  return ListBreaksItemFromJSONTyped(json, false);
}

export function ListBreaksItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBreaksItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': json['title'],
    'format': json['format'],
    'status': json['status'],
    'slug': json['slug'],
    'createdAt': (new Date(json['createdAt'])),
    'spots': json['spots'],
    'paid': json['paid'],
  };
}

export function ListBreaksItemToJSON(value?: ListBreaksItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'format': value.format,
    'status': value.status,
    'slug': value.slug,
    'createdAt': (value.createdAt.toISOString()),
    'spots': value.spots,
    'paid': value.paid,
  };
}

