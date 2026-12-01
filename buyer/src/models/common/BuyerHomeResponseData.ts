import { exists } from '../../runtime.ts';
import { BuyerHomeResponseDataDecor, BuyerHomeResponseDataDecorFromJSON, BuyerHomeResponseDataDecorToJSON } from './BuyerHomeResponseDataDecor.ts';
import { BuyerHomeResponseDataGiftShelf, BuyerHomeResponseDataGiftShelfFromJSON, BuyerHomeResponseDataGiftShelfToJSON } from './BuyerHomeResponseDataGiftShelf.ts';
import { BuyerHomeResponseDataGuestbook, BuyerHomeResponseDataGuestbookFromJSON, BuyerHomeResponseDataGuestbookToJSON } from './BuyerHomeResponseDataGuestbook.ts';
import { BuyerHomeResponseDataLayout, BuyerHomeResponseDataLayoutFromJSON, BuyerHomeResponseDataLayoutToJSON } from './BuyerHomeResponseDataLayout.ts';
import { BuyerHomeResponseDataOwner, BuyerHomeResponseDataOwnerFromJSON, BuyerHomeResponseDataOwnerToJSON } from './BuyerHomeResponseDataOwner.ts';
import { BuyerHomeResponseDataPinCase, BuyerHomeResponseDataPinCaseFromJSON, BuyerHomeResponseDataPinCaseToJSON } from './BuyerHomeResponseDataPinCase.ts';
import { BuyerHomeResponseDataPullsShelf, BuyerHomeResponseDataPullsShelfFromJSON, BuyerHomeResponseDataPullsShelfToJSON } from './BuyerHomeResponseDataPullsShelf.ts';
import { BuyerHomeResponseDataRoom, BuyerHomeResponseDataRoomFromJSON, BuyerHomeResponseDataRoomToJSON } from './BuyerHomeResponseDataRoom.ts';
import { BuyerHomeResponseDataSetWall, BuyerHomeResponseDataSetWallFromJSON, BuyerHomeResponseDataSetWallToJSON } from './BuyerHomeResponseDataSetWall.ts';
import { BuyerHomeResponseDataVaultWall, BuyerHomeResponseDataVaultWallFromJSON, BuyerHomeResponseDataVaultWallToJSON } from './BuyerHomeResponseDataVaultWall.ts';
export interface BuyerHomeResponseData {
	slug: string;
	presenceSlug: string;
	owner: BuyerHomeResponseDataOwner;
	privacy: BuyerHomeResponseDataPrivacyEnum;
	theme: BuyerHomeResponseDataThemeEnum;
	decor: BuyerHomeResponseDataDecor;
	isOwner: boolean;
	/** The viewer may open build mode here: the owner, or a co-builder who is still a friend (builders.ts). */
	canBuild: boolean;
	room: BuyerHomeResponseDataRoom;
	layout: Array<BuyerHomeResponseDataLayout>;
	guestbook: Array<BuyerHomeResponseDataGuestbook>;
	giftShelf?: BuyerHomeResponseDataGiftShelf | null;
	pullsShelf?: BuyerHomeResponseDataPullsShelf | null;
	/** The owner's earned pins, rarest first, when a pin case stands here (pin-case.ts). */
	pinCase?: Array<BuyerHomeResponseDataPinCase> | null;
	vaultWall?: BuyerHomeResponseDataVaultWall | null;
	setWall?: BuyerHomeResponseDataSetWall | null;
	/** People in the home right now, every copy together. */
	here: number;
	updatedAt: string;
}
export enum BuyerHomeResponseDataPrivacyEnum {
	Open = 'open',
	Friends = 'friends',
	Locked = 'locked'
}/**
*/
export enum BuyerHomeResponseDataThemeEnum {
	Studio = 'studio',
	Noir = 'noir',
	Daylight = 'daylight',
	Vitrine = 'vitrine',
	Storybook = 'storybook'
}
export function BuyerHomeResponseDataFromJSON(json: any): BuyerHomeResponseData {
	return BuyerHomeResponseDataFromJSONTyped(json, false);
}
export function BuyerHomeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerHomeResponseData {
	if (json == null) return json;
	return {
		'slug': json['slug'],
		'presenceSlug': json['presenceSlug'],
		'owner': BuyerHomeResponseDataOwnerFromJSON(json['owner']),
		'privacy': json['privacy'],
		'theme': json['theme'],
		'decor': BuyerHomeResponseDataDecorFromJSON(json['decor']),
		'isOwner': json['isOwner'],
		'canBuild': json['canBuild'],
		'room': BuyerHomeResponseDataRoomFromJSON(json['room']),
		'layout': ((json['layout'] as Array<any>).map(BuyerHomeResponseDataLayoutFromJSON)),
		'guestbook': ((json['guestbook'] as Array<any>).map(BuyerHomeResponseDataGuestbookFromJSON)),
		'giftShelf': !exists(json, 'giftShelf') ? undefined : BuyerHomeResponseDataGiftShelfFromJSON(json['giftShelf']),
		'pullsShelf': !exists(json, 'pullsShelf') ? undefined : BuyerHomeResponseDataPullsShelfFromJSON(json['pullsShelf']),
		'pinCase': !exists(json, 'pinCase') ? undefined : (json['pinCase'] === null ? null : (json['pinCase'] as Array<any>).map(BuyerHomeResponseDataPinCaseFromJSON)),
		'vaultWall': !exists(json, 'vaultWall') ? undefined : BuyerHomeResponseDataVaultWallFromJSON(json['vaultWall']),
		'setWall': !exists(json, 'setWall') ? undefined : BuyerHomeResponseDataSetWallFromJSON(json['setWall']),
		'here': json['here'],
		'updatedAt': json['updatedAt'],
	};
}
export function BuyerHomeResponseDataToJSON(value?: BuyerHomeResponseData | null): any {
	if (value == null) return value;
	return {
		'slug': value.slug,
		'presenceSlug': value.presenceSlug,
		'owner': BuyerHomeResponseDataOwnerToJSON(value.owner),
		'privacy': value.privacy,
		'theme': value.theme,
		'decor': BuyerHomeResponseDataDecorToJSON(value.decor),
		'isOwner': value.isOwner,
		'canBuild': value.canBuild,
		'room': BuyerHomeResponseDataRoomToJSON(value.room),
		'layout': ((value.layout as Array<any>).map(BuyerHomeResponseDataLayoutToJSON)),
		'guestbook': ((value.guestbook as Array<any>).map(BuyerHomeResponseDataGuestbookToJSON)),
		'giftShelf': BuyerHomeResponseDataGiftShelfToJSON(value.giftShelf),
		'pullsShelf': BuyerHomeResponseDataPullsShelfToJSON(value.pullsShelf),
		'pinCase': value.pinCase === undefined ? undefined : (value.pinCase === null ? null : (value.pinCase as Array<any>).map(BuyerHomeResponseDataPinCaseToJSON)),
		'vaultWall': BuyerHomeResponseDataVaultWallToJSON(value.vaultWall),
		'setWall': BuyerHomeResponseDataSetWallToJSON(value.setWall),
		'here': value.here,
		'updatedAt': value.updatedAt,
	};
}
