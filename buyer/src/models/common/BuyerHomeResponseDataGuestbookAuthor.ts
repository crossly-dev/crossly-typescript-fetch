export interface BuyerHomeResponseDataGuestbookAuthor {
	name: string;
}
export function BuyerHomeResponseDataGuestbookAuthorFromJSON(json: any): BuyerHomeResponseDataGuestbookAuthor {
	return BuyerHomeResponseDataGuestbookAuthorFromJSONTyped(json, false);
}
export function BuyerHomeResponseDataGuestbookAuthorFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerHomeResponseDataGuestbookAuthor {
	if (json == null) return json;
	return {
		'name': json['name'],
	};
}
export function BuyerHomeResponseDataGuestbookAuthorToJSON(value?: BuyerHomeResponseDataGuestbookAuthor | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
	};
}
