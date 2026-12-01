export interface ListMarketingSubscribersItem {
	id: string;
	email: string;
	name?: string | null;
	source: ListMarketingSubscribersItemSourceEnum;
	status: ListMarketingSubscribersItemStatusEnum;
	tags: Array<string>;
	/** A Crossly buyer account the address belongs to, when known. */
	buyerId?: string | null;
	consentAt?: string | null;
	unsubscribedAt?: string | null;
	createdAt: string;
}
export enum ListMarketingSubscribersItemSourceEnum {
	Live = 'live',
	Manual = 'manual',
	Import = 'import',
	SiteNewsletter = 'site_newsletter',
	SitePopup = 'site_popup',
	SiteFooter = 'site_footer',
	Checkout = 'checkout',
	Lookbook = 'lookbook'
}/**
*/
export enum ListMarketingSubscribersItemStatusEnum {
	Subscribed = 'subscribed',
	Unsubscribed = 'unsubscribed'
}
export function ListMarketingSubscribersItemFromJSON(json: any): ListMarketingSubscribersItem {
	return ListMarketingSubscribersItemFromJSONTyped(json, false);
}
export function ListMarketingSubscribersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListMarketingSubscribersItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'email': json['email'],
		'name': json['name'] ?? undefined,
		'source': json['source'],
		'status': json['status'],
		'tags': json['tags'],
		'buyerId': json['buyerId'] ?? undefined,
		'consentAt': json['consentAt'] ?? undefined,
		'unsubscribedAt': json['unsubscribedAt'] ?? undefined,
		'createdAt': json['createdAt'],
	};
}
export function ListMarketingSubscribersItemToJSON(value?: ListMarketingSubscribersItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'email': value.email,
		'name': value.name,
		'source': value.source,
		'status': value.status,
		'tags': value.tags,
		'buyerId': value.buyerId,
		'consentAt': value.consentAt,
		'unsubscribedAt': value.unsubscribedAt,
		'createdAt': value.createdAt,
	};
}
