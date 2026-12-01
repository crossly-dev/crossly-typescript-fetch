import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldPromotedItem {
  kind: ListWorldPromotedItemKindEnum;
  /**
   * The showroom's scene id, or the convention id.
   */
  id: string;
  name: string;
  /**
   * The place to walk into: the showroom's public slug, or the convention hall's (null = not walkable yet).
   */
  slug?: string | null;
  /**
   * A convention's start and end (ISO); null for a showroom.
   */
  startsAt?: string | null;
  endsAt?: string | null;
  sponsored: boolean;
  /**
   * POST it to the click endpoint when the visitor opens the place (the billable event).
   */
  adToken: string;
}

export enum ListWorldPromotedItemKindEnum {
  Showroom = 'showroom',
  Convention = 'convention'
}

export function ListWorldPromotedItemFromJSON(json: any): ListWorldPromotedItem {
  return ListWorldPromotedItemFromJSONTyped(json, false);
}

export function ListWorldPromotedItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldPromotedItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'id': json['id'],
    'name': json['name'],
    'slug': !exists(json, 'slug') ? undefined : json['slug'],
    'startsAt': !exists(json, 'startsAt') ? undefined : json['startsAt'],
    'endsAt': !exists(json, 'endsAt') ? undefined : json['endsAt'],
    'sponsored': json['sponsored'],
    'adToken': json['adToken'],
  };
}

export function ListWorldPromotedItemToJSON(value?: ListWorldPromotedItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'id': value.id,
    'name': value.name,
    'slug': value.slug,
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'sponsored': value.sponsored,
    'adToken': value.adToken,
  };
}

