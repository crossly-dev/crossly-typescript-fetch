export interface CreateBuyerOfferResponseDataOffer {
	id: string;
	platformListingId: string;
	buyerUserId: string;
	amountCents: number;
	status: string;
	message?: string | null;
}
export function CreateBuyerOfferResponseDataOfferFromJSON(json: any): CreateBuyerOfferResponseDataOffer {
	return CreateBuyerOfferResponseDataOfferFromJSONTyped(json, false);
}
export function CreateBuyerOfferResponseDataOfferFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerOfferResponseDataOffer {
	if (json == null) return json;
	return {
		'id': json['id'],
		'platformListingId': json['platformListingId'],
		'buyerUserId': json['buyerUserId'],
		'amountCents': json['amountCents'],
		'status': json['status'],
		'message': json['message'] ?? undefined,
	};
}
export function CreateBuyerOfferResponseDataOfferToJSON(value?: CreateBuyerOfferResponseDataOffer | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'platformListingId': value.platformListingId,
		'buyerUserId': value.buyerUserId,
		'amountCents': value.amountCents,
		'status': value.status,
		'message': value.message,
	};
}
