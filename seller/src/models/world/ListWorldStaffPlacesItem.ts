import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldStaffPlacesItem {
  kind: ListWorldStaffPlacesItemKindEnum;
  id: string;
  /**
   * The room or street the worker stands in (presence is sampled here).
   */
  slug: string;
  name: string;
  /**
   * For a stall or convention: when it runs (shifts must fall inside).
   */
  startsAt?: string | null;
  endsAt?: string | null;
}

export enum ListWorldStaffPlacesItemKindEnum {
  Showroom = 'showroom',
  Convention = 'convention',
  Stall = 'stall'
}

export function ListWorldStaffPlacesItemFromJSON(json: any): ListWorldStaffPlacesItem {
  return ListWorldStaffPlacesItemFromJSONTyped(json, false);
}

export function ListWorldStaffPlacesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldStaffPlacesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'id': json['id'],
    'slug': json['slug'],
    'name': json['name'],
    'startsAt': !exists(json, 'startsAt') ? undefined : json['startsAt'],
    'endsAt': !exists(json, 'endsAt') ? undefined : json['endsAt'],
  };
}

export function ListWorldStaffPlacesItemToJSON(value?: ListWorldStaffPlacesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'id': value.id,
    'slug': value.slug,
    'name': value.name,
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
  };
}

