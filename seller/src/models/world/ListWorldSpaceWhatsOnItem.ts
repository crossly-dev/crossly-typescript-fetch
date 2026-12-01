import { exists, mapValues } from '../../runtime.ts';
export interface ListWorldSpaceWhatsOnItem {
  id: string;
  title: string;
  kind: string;
  startsAt: string;
  endsAt: string;
  slug: string;
  spaceName: string;
  place: ListWorldSpaceWhatsOnItemPlaceEnum;
  /**
   * Run by a Host at WHATS_ON_FEATURE_LEVEL+ (shared reputation.ts): badged, and first when it starts within two days.
   */
  featured?: boolean | null;
}

export enum ListWorldSpaceWhatsOnItemPlaceEnum {
  Stage = 'stage',
  Street = 'street',
  Festival = 'festival',
  Space = 'space'
}

export function ListWorldSpaceWhatsOnItemFromJSON(json: any): ListWorldSpaceWhatsOnItem {
  return ListWorldSpaceWhatsOnItemFromJSONTyped(json, false);
}

export function ListWorldSpaceWhatsOnItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldSpaceWhatsOnItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'title': json['title'],
    'kind': json['kind'],
    'startsAt': json['startsAt'],
    'endsAt': json['endsAt'],
    'slug': json['slug'],
    'spaceName': json['spaceName'],
    'place': json['place'],
    'featured': !exists(json, 'featured') ? undefined : json['featured'],
  };
}

export function ListWorldSpaceWhatsOnItemToJSON(value?: ListWorldSpaceWhatsOnItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'title': value.title,
    'kind': value.kind,
    'startsAt': value.startsAt,
    'endsAt': value.endsAt,
    'slug': value.slug,
    'spaceName': value.spaceName,
    'place': value.place,
    'featured': value.featured,
  };
}

