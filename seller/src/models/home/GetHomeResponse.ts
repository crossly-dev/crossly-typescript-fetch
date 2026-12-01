import { exists, mapValues } from '../../runtime.ts';
import {
  GetHomeResponseDecor,
  GetHomeResponseDecorFromJSON,
  GetHomeResponseDecorFromJSONTyped,
  GetHomeResponseDecorToJSON,
} from './GetHomeResponseDecor.ts';
import {
  GetHomeResponseGiftShelf,
  GetHomeResponseGiftShelfFromJSON,
  GetHomeResponseGiftShelfFromJSONTyped,
  GetHomeResponseGiftShelfToJSON,
} from './GetHomeResponseGiftShelf.ts';
import {
  GetHomeResponseGuestbook,
  GetHomeResponseGuestbookFromJSON,
  GetHomeResponseGuestbookFromJSONTyped,
  GetHomeResponseGuestbookToJSON,
} from './GetHomeResponseGuestbook.ts';
import {
  GetHomeResponseLayout,
  GetHomeResponseLayoutFromJSON,
  GetHomeResponseLayoutFromJSONTyped,
  GetHomeResponseLayoutToJSON,
} from './GetHomeResponseLayout.ts';
import {
  GetHomeResponsePinCase,
  GetHomeResponsePinCaseFromJSON,
  GetHomeResponsePinCaseFromJSONTyped,
  GetHomeResponsePinCaseToJSON,
} from './GetHomeResponsePinCase.ts';
import {
  GetHomeResponsePullsShelf,
  GetHomeResponsePullsShelfFromJSON,
  GetHomeResponsePullsShelfFromJSONTyped,
  GetHomeResponsePullsShelfToJSON,
} from './GetHomeResponsePullsShelf.ts';
import {
  GetHomeResponseRoom,
  GetHomeResponseRoomFromJSON,
  GetHomeResponseRoomFromJSONTyped,
  GetHomeResponseRoomToJSON,
} from './GetHomeResponseRoom.ts';
import {
  GetHomeResponseSetWall,
  GetHomeResponseSetWallFromJSON,
  GetHomeResponseSetWallFromJSONTyped,
  GetHomeResponseSetWallToJSON,
} from './GetHomeResponseSetWall.ts';
import {
  GetHomeResponseVaultWall,
  GetHomeResponseVaultWallFromJSON,
  GetHomeResponseVaultWallFromJSONTyped,
  GetHomeResponseVaultWallToJSON,
} from './GetHomeResponseVaultWall.ts';
import {
  UserIdName,
  UserIdNameFromJSON,
  UserIdNameFromJSONTyped,
  UserIdNameToJSON,
} from '../common/UserIdName.ts';

export interface GetHomeResponse {
  slug: string;
  presenceSlug: string;
  owner: UserIdName;
  privacy: GetHomeResponsePrivacyEnum;
  theme: GetHomeResponseThemeEnum;
  decor: GetHomeResponseDecor;
  isOwner: boolean;
  /**
   * The viewer may open build mode here: the owner, or a co-builder who is still a friend (builders.ts).
   */
  canBuild: boolean;
  room: GetHomeResponseRoom;
  layout: Array<GetHomeResponseLayout>;
  guestbook: Array<GetHomeResponseGuestbook>;
  giftShelf?: GetHomeResponseGiftShelf | null;
  pullsShelf?: GetHomeResponsePullsShelf | null;
  /**
   * The owner's earned pins, rarest first, when a pin case stands here (pin-case.ts).
   */
  pinCase?: Array<GetHomeResponsePinCase> | null;
  vaultWall?: GetHomeResponseVaultWall | null;
  setWall?: GetHomeResponseSetWall | null;
  /**
   * People in the home right now, every copy together.
   */
  here: number;
  updatedAt: string;
}

export enum GetHomeResponsePrivacyEnum {
  Open = 'open',
  Friends = 'friends',
  Locked = 'locked'
}/**
*/
export enum GetHomeResponseThemeEnum {
  Studio = 'studio',
  Noir = 'noir',
  Daylight = 'daylight',
  Vitrine = 'vitrine',
  Storybook = 'storybook'
}

export function GetHomeResponseFromJSON(json: any): GetHomeResponse {
  return GetHomeResponseFromJSONTyped(json, false);
}

export function GetHomeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetHomeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'slug': json['slug'],
    'presenceSlug': json['presenceSlug'],
    'owner': UserIdNameFromJSON(json['owner']),
    'privacy': json['privacy'],
    'theme': json['theme'],
    'decor': GetHomeResponseDecorFromJSON(json['decor']),
    'isOwner': json['isOwner'],
    'canBuild': json['canBuild'],
    'room': GetHomeResponseRoomFromJSON(json['room']),
    'layout': ((json['layout'] as Array<any>).map(GetHomeResponseLayoutFromJSON)),
    'guestbook': ((json['guestbook'] as Array<any>).map(GetHomeResponseGuestbookFromJSON)),
    'giftShelf': !exists(json, 'giftShelf') ? undefined : GetHomeResponseGiftShelfFromJSON(json['giftShelf']),
    'pullsShelf': !exists(json, 'pullsShelf') ? undefined : GetHomeResponsePullsShelfFromJSON(json['pullsShelf']),
    'pinCase': !exists(json, 'pinCase') ? undefined : (json['pinCase'] === null ? null : (json['pinCase'] as Array<any>).map(GetHomeResponsePinCaseFromJSON)),
    'vaultWall': !exists(json, 'vaultWall') ? undefined : GetHomeResponseVaultWallFromJSON(json['vaultWall']),
    'setWall': !exists(json, 'setWall') ? undefined : GetHomeResponseSetWallFromJSON(json['setWall']),
    'here': json['here'],
    'updatedAt': json['updatedAt'],
  };
}

export function GetHomeResponseToJSON(value?: GetHomeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'slug': value.slug,
    'presenceSlug': value.presenceSlug,
    'owner': UserIdNameToJSON(value.owner),
    'privacy': value.privacy,
    'theme': value.theme,
    'decor': GetHomeResponseDecorToJSON(value.decor),
    'isOwner': value.isOwner,
    'canBuild': value.canBuild,
    'room': GetHomeResponseRoomToJSON(value.room),
    'layout': ((value.layout as Array<any>).map(GetHomeResponseLayoutToJSON)),
    'guestbook': ((value.guestbook as Array<any>).map(GetHomeResponseGuestbookToJSON)),
    'giftShelf': GetHomeResponseGiftShelfToJSON(value.giftShelf),
    'pullsShelf': GetHomeResponsePullsShelfToJSON(value.pullsShelf),
    'pinCase': value.pinCase === undefined ? undefined : (value.pinCase === null ? null : (value.pinCase as Array<any>).map(GetHomeResponsePinCaseToJSON)),
    'vaultWall': GetHomeResponseVaultWallToJSON(value.vaultWall),
    'setWall': GetHomeResponseSetWallToJSON(value.setWall),
    'here': value.here,
    'updatedAt': value.updatedAt,
  };
}

