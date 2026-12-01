import { BuyerHomeResponseDataGuestbookAuthor, BuyerHomeResponseDataGuestbookAuthorFromJSON, BuyerHomeResponseDataGuestbookAuthorToJSON } from './BuyerHomeResponseDataGuestbookAuthor.ts';
export interface BuyerHomeResponseDataGuestbook {
	id: string;
	author: BuyerHomeResponseDataGuestbookAuthor;
	body: string;
	createdAt: string;
	/** You wrote it (so you are not offered "report" on your own words). */
	mine: boolean;
	/** Owner only: hidden from visitors. */
	hidden?: boolean | null;
}
export function BuyerHomeResponseDataGuestbookFromJSON(json: any): BuyerHomeResponseDataGuestbook {
	return BuyerHomeResponseDataGuestbookFromJSONTyped(json, false);
}
export function BuyerHomeResponseDataGuestbookFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerHomeResponseDataGuestbook {
	if (json == null) return json;
	return {
		'id': json['id'],
		'author': BuyerHomeResponseDataGuestbookAuthorFromJSON(json['author']),
		'body': json['body'],
		'createdAt': json['createdAt'],
		'mine': json['mine'],
		'hidden': json['hidden'] ?? undefined,
	};
}
export function BuyerHomeResponseDataGuestbookToJSON(value?: BuyerHomeResponseDataGuestbook | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'author': BuyerHomeResponseDataGuestbookAuthorToJSON(value.author),
		'body': value.body,
		'createdAt': value.createdAt,
		'mine': value.mine,
		'hidden': value.hidden,
	};
}
