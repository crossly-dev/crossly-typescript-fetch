import { GetSellerProfileResponseDataResolvedDocumentHeroButtonsItem, GetSellerProfileResponseDataResolvedDocumentHeroButtonsItemFromJSON, GetSellerProfileResponseDataResolvedDocumentHeroButtonsItemToJSON } from './GetSellerProfileResponseDataResolvedDocumentHeroButtonsItem.ts';
export interface GetSellerProfileResponseDataResolvedDocumentHero {
	layout: GetSellerProfileResponseDataResolvedDocumentHeroLayoutEnum;
	/** No avatar → initials on the accent. */
	avatar: { [key: string]: any; };
	showHandle: boolean;
	showMemberSince: boolean;
	showVerifiedBadge: boolean;
	/** The big numbers under the name. ≤ 4. */
	headlineStats: Array<{ [key: string]: any; }>;
	buttons: Array<GetSellerProfileResponseDataResolvedDocumentHeroButtonsItem>;
}
export enum GetSellerProfileResponseDataResolvedDocumentHeroLayoutEnum {
	Split = 'split',
	Card = 'card',
	Banner = 'banner',
	Centered = 'centered',
	Minimal = 'minimal'
}
export function GetSellerProfileResponseDataResolvedDocumentHeroFromJSON(json: any): GetSellerProfileResponseDataResolvedDocumentHero {
	return GetSellerProfileResponseDataResolvedDocumentHeroFromJSONTyped(json, false);
}
export function GetSellerProfileResponseDataResolvedDocumentHeroFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetSellerProfileResponseDataResolvedDocumentHero {
	if (json == null) return json;
	return {
		'layout': json['layout'],
		'avatar': json['avatar'],
		'showHandle': json['showHandle'],
		'showMemberSince': json['showMemberSince'],
		'showVerifiedBadge': json['showVerifiedBadge'],
		'headlineStats': json['headlineStats'],
		'buttons': ((json['buttons'] as Array<any>).map(GetSellerProfileResponseDataResolvedDocumentHeroButtonsItemFromJSON)),
	};
}
export function GetSellerProfileResponseDataResolvedDocumentHeroToJSON(value?: GetSellerProfileResponseDataResolvedDocumentHero | null): any {
	if (value == null) return value;
	return {
		'layout': value.layout,
		'avatar': value.avatar,
		'showHandle': value.showHandle,
		'showMemberSince': value.showMemberSince,
		'showVerifiedBadge': value.showVerifiedBadge,
		'headlineStats': value.headlineStats,
		'buttons': ((value.buttons as Array<any>).map(GetSellerProfileResponseDataResolvedDocumentHeroButtonsItemToJSON)),
	};
}
