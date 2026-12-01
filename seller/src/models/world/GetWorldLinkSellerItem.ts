import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldLinkSellerItem {
  experienceId: string;
  key: string;
  title: string;
  subtitle: string;
  thumbnail?: string | null;
  ccu: number;
  rating: GetWorldLinkSellerItemRatingEnum;
  /**
   * Content descriptors shown with the badge.
   */
  descriptors?: Array<string> | null;
  reason: GetWorldLinkSellerItemReasonEnum;
  /**
   * Where Play goes: `/play/w/<id>?src=<surface>`.
   */
  href: string;
}

export enum GetWorldLinkSellerItemRatingEnum {
  Everyone = 'everyone',
  Teen = 'teen',
  Mature = 'mature'
}/**
*/
export enum GetWorldLinkSellerItemReasonEnum {
  Seller = 'seller',
  CardGame = 'card_game',
  Placed = 'placed'
}

export function GetWorldLinkSellerItemFromJSON(json: any): GetWorldLinkSellerItem {
  return GetWorldLinkSellerItemFromJSONTyped(json, false);
}

export function GetWorldLinkSellerItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldLinkSellerItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'experienceId': json['experienceId'],
    'key': json['key'],
    'title': json['title'],
    'subtitle': json['subtitle'],
    'thumbnail': !exists(json, 'thumbnail') ? undefined : json['thumbnail'],
    'ccu': json['ccu'],
    'rating': json['rating'],
    'descriptors': !exists(json, 'descriptors') ? undefined : json['descriptors'],
    'reason': json['reason'],
    'href': json['href'],
  };
}

export function GetWorldLinkSellerItemToJSON(value?: GetWorldLinkSellerItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'experienceId': value.experienceId,
    'key': value.key,
    'title': value.title,
    'subtitle': value.subtitle,
    'thumbnail': value.thumbnail,
    'ccu': value.ccu,
    'rating': value.rating,
    'descriptors': value.descriptors,
    'reason': value.reason,
    'href': value.href,
  };
}

