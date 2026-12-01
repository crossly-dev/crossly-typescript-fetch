export interface BuyerHomeResponseDataOwner {
	userId: string;
	name: string;
}
export function BuyerHomeResponseDataOwnerFromJSON(json: any): BuyerHomeResponseDataOwner {
	return BuyerHomeResponseDataOwnerFromJSONTyped(json, false);
}
export function BuyerHomeResponseDataOwnerFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerHomeResponseDataOwner {
	if (json == null) return json;
	return {
		'userId': json['userId'],
		'name': json['name'],
	};
}
export function BuyerHomeResponseDataOwnerToJSON(value?: BuyerHomeResponseDataOwner | null): any {
	if (value == null) return value;
	return {
		'userId': value.userId,
		'name': value.name,
	};
}
