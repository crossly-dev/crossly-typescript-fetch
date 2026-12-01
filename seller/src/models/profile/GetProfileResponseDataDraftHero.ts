import { exists, mapValues } from '../../runtime.ts';
import {
  GetProfileResponseDataDraftHeroAvatar,
  GetProfileResponseDataDraftHeroAvatarFromJSON,
  GetProfileResponseDataDraftHeroAvatarFromJSONTyped,
  GetProfileResponseDataDraftHeroAvatarToJSON,
} from './GetProfileResponseDataDraftHeroAvatar.ts';
import {
  GetProfileResponseDataDraftHeroButtonsItem,
  GetProfileResponseDataDraftHeroButtonsItemFromJSON,
  GetProfileResponseDataDraftHeroButtonsItemFromJSONTyped,
  GetProfileResponseDataDraftHeroButtonsItemToJSON,
} from './GetProfileResponseDataDraftHeroButtonsItem.ts';

export interface GetProfileResponseDataDraftHero {
  layout: GetProfileResponseDataDraftHeroLayoutEnum;
  avatar: GetProfileResponseDataDraftHeroAvatar;
  showHandle: boolean;
  showMemberSince: boolean;
  showVerifiedBadge: boolean;
  /**
   * The big numbers under the name. ≤ 4.
   */
  headlineStats: Array<{ [key: string]: any; }>;
  buttons: Array<GetProfileResponseDataDraftHeroButtonsItem>;
}

export enum GetProfileResponseDataDraftHeroLayoutEnum {
  Split = 'split',
  Card = 'card',
  Banner = 'banner',
  Centered = 'centered',
  Minimal = 'minimal'
}

export function GetProfileResponseDataDraftHeroFromJSON(json: any): GetProfileResponseDataDraftHero {
  return GetProfileResponseDataDraftHeroFromJSONTyped(json, false);
}

export function GetProfileResponseDataDraftHeroFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProfileResponseDataDraftHero {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'layout': json['layout'],
    'avatar': GetProfileResponseDataDraftHeroAvatarFromJSON(json['avatar']),
    'showHandle': json['showHandle'],
    'showMemberSince': json['showMemberSince'],
    'showVerifiedBadge': json['showVerifiedBadge'],
    'headlineStats': json['headlineStats'],
    'buttons': ((json['buttons'] as Array<any>).map(GetProfileResponseDataDraftHeroButtonsItemFromJSON)),
  };
}

export function GetProfileResponseDataDraftHeroToJSON(value?: GetProfileResponseDataDraftHero | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'layout': value.layout,
    'avatar': GetProfileResponseDataDraftHeroAvatarToJSON(value.avatar),
    'showHandle': value.showHandle,
    'showMemberSince': value.showMemberSince,
    'showVerifiedBadge': value.showVerifiedBadge,
    'headlineStats': value.headlineStats,
    'buttons': ((value.buttons as Array<any>).map(GetProfileResponseDataDraftHeroButtonsItemToJSON)),
  };
}

