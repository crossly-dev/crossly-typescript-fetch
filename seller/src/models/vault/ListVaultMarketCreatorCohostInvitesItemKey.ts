import { exists, mapValues } from '../../runtime.ts';
export interface ListVaultMarketCreatorCohostInvitesItemKey {
  id: string;
  slug: string;
  title: string;
  status: ListVaultMarketCreatorCohostInvitesItemKeyStatusEnum;
  bookKey: string;
  opensAt?: string | null;
  liveStreamId?: string | null;
  openingHref: string;
  showHref?: string | null;
}

export enum ListVaultMarketCreatorCohostInvitesItemKeyStatusEnum {
  Live = 'live',
  Cancelled = 'cancelled',
  Opening = 'opening',
  Planned = 'planned',
  Inviting = 'inviting'
}

export function ListVaultMarketCreatorCohostInvitesItemKeyFromJSON(json: any): ListVaultMarketCreatorCohostInvitesItemKey {
  return ListVaultMarketCreatorCohostInvitesItemKeyFromJSONTyped(json, false);
}

export function ListVaultMarketCreatorCohostInvitesItemKeyFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketCreatorCohostInvitesItemKey {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'slug': json['slug'],
    'title': json['title'],
    'status': json['status'],
    'bookKey': json['bookKey'],
    'opensAt': !exists(json, 'opensAt') ? undefined : json['opensAt'],
    'liveStreamId': !exists(json, 'liveStreamId') ? undefined : json['liveStreamId'],
    'openingHref': json['openingHref'],
    'showHref': !exists(json, 'showHref') ? undefined : json['showHref'],
  };
}

export function ListVaultMarketCreatorCohostInvitesItemKeyToJSON(value?: ListVaultMarketCreatorCohostInvitesItemKey | null): any {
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
    'status': value.status,
    'bookKey': value.bookKey,
    'opensAt': value.opensAt,
    'liveStreamId': value.liveStreamId,
    'openingHref': value.openingHref,
    'showHref': value.showHref,
  };
}

