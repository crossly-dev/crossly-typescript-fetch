import { NameObject, NameObjectFromJSON, NameObjectToJSON } from '../common/NameObject.ts';
export interface GetHomeResponseGuestbook {
	id: string;
	author: NameObject;
	body: string;
	createdAt: string;
	/** You wrote it (so you are not offered "report" on your own words). */
	mine: boolean;
	/** Owner only: hidden from visitors. */
	hidden?: boolean | null;
}
export function GetHomeResponseGuestbookFromJSON(json: any): GetHomeResponseGuestbook {
	return GetHomeResponseGuestbookFromJSONTyped(json, false);
}
export function GetHomeResponseGuestbookFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetHomeResponseGuestbook {
	if (json == null) return json;
	return {
		'id': json['id'],
		'author': NameObjectFromJSON(json['author']),
		'body': json['body'],
		'createdAt': json['createdAt'],
		'mine': json['mine'],
		'hidden': json['hidden'] ?? undefined,
	};
}
export function GetHomeResponseGuestbookToJSON(value?: GetHomeResponseGuestbook | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'author': NameObjectToJSON(value.author),
		'body': value.body,
		'createdAt': value.createdAt,
		'mine': value.mine,
		'hidden': value.hidden,
	};
}
