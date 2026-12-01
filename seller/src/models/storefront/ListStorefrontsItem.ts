import { exists, mapValues } from '../../runtime.ts';
export interface ListStorefrontsItem {
  id: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
  status: ListStorefrontsItemStatusEnum;
  isDefault: boolean;
  ownerUserId: string;
  slug: string;
  nameAuto: boolean;
  onboardedAt?: Date | null;
  currency?: string | null;
}

export enum ListStorefrontsItemStatusEnum {
  Draft = 'draft',
  Live = 'live',
  Paused = 'paused',
  Archived = 'archived'
}

export function ListStorefrontsItemFromJSON(json: any): ListStorefrontsItem {
  return ListStorefrontsItemFromJSONTyped(json, false);
}

export function ListStorefrontsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListStorefrontsItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'createdAt': (new Date(json['createdAt'])),
    'updatedAt': (new Date(json['updatedAt'])),
    'status': json['status'],
    'isDefault': json['isDefault'],
    'ownerUserId': json['ownerUserId'],
    'slug': json['slug'],
    'nameAuto': json['nameAuto'],
    'onboardedAt': !exists(json, 'onboardedAt') ? undefined : (json['onboardedAt'] === null ? null : new Date(json['onboardedAt'])),
    'currency': !exists(json, 'currency') ? undefined : json['currency'],
  };
}

export function ListStorefrontsItemToJSON(value?: ListStorefrontsItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'createdAt': (value.createdAt.toISOString()),
    'updatedAt': (value.updatedAt.toISOString()),
    'status': value.status,
    'isDefault': value.isDefault,
    'ownerUserId': value.ownerUserId,
    'slug': value.slug,
    'nameAuto': value.nameAuto,
    'onboardedAt': value.onboardedAt === undefined ? undefined : (value.onboardedAt === null ? null : value.onboardedAt.toISOString()),
    'currency': value.currency,
  };
}

