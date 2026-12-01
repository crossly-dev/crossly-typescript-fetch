export interface CreateRentalExtensionDecideRequest {
	approve: boolean;
}
export function CreateRentalExtensionDecideRequestFromJSON(json: any): CreateRentalExtensionDecideRequest {
	return CreateRentalExtensionDecideRequestFromJSONTyped(json, false);
}
export function CreateRentalExtensionDecideRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRentalExtensionDecideRequest {
	if (json == null) return json;
	return {
		'approve': json['approve'],
	};
}
export function CreateRentalExtensionDecideRequestToJSON(value?: CreateRentalExtensionDecideRequest | null): any {
	if (value == null) return value;
	return {
		'approve': value.approve,
	};
}
