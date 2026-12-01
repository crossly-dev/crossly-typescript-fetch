export interface CreateBuyerRentalArrivalPhotoRequest {
	photos: Array<string>;
}
export function CreateBuyerRentalArrivalPhotoRequestFromJSON(json: any): CreateBuyerRentalArrivalPhotoRequest {
	return CreateBuyerRentalArrivalPhotoRequestFromJSONTyped(json, false);
}
export function CreateBuyerRentalArrivalPhotoRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerRentalArrivalPhotoRequest {
	if (json == null) return json;
	return {
		'photos': json['photos'],
	};
}
export function CreateBuyerRentalArrivalPhotoRequestToJSON(value?: CreateBuyerRentalArrivalPhotoRequest | null): any {
	if (value == null) return value;
	return {
		'photos': value.photos,
	};
}
