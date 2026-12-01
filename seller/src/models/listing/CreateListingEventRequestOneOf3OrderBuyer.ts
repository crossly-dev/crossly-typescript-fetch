export interface CreateListingEventRequestOneOf3OrderBuyer {
	username?: string;
	name?: string;
	email?: string;
	address?: { [key: string]: any; };
}
export function CreateListingEventRequestOneOf3OrderBuyerFromJSON(json: any): CreateListingEventRequestOneOf3OrderBuyer {
	return CreateListingEventRequestOneOf3OrderBuyerFromJSONTyped(json, false);
}
export function CreateListingEventRequestOneOf3OrderBuyerFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingEventRequestOneOf3OrderBuyer {
	if (json == null) return json;
	return {
		'username': json['username'] ?? undefined,
		'name': json['name'] ?? undefined,
		'email': json['email'] ?? undefined,
		'address': json['address'] ?? undefined,
	};
}
export function CreateListingEventRequestOneOf3OrderBuyerToJSON(value?: CreateListingEventRequestOneOf3OrderBuyer | null): any {
	if (value == null) return value;
	return {
		'username': value.username,
		'name': value.name,
		'email': value.email,
		'address': value.address,
	};
}
