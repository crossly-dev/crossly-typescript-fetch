export interface CreateRentalClaimRequest {
	cents: number;
	note: string;
	photos?: Array<string>;
}
export function CreateRentalClaimRequestFromJSON(json: any): CreateRentalClaimRequest {
	return CreateRentalClaimRequestFromJSONTyped(json, false);
}
export function CreateRentalClaimRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateRentalClaimRequest {
	if (json == null) return json;
	return {
		'cents': json['cents'],
		'note': json['note'],
		'photos': json['photos'] ?? undefined,
	};
}
export function CreateRentalClaimRequestToJSON(value?: CreateRentalClaimRequest | null): any {
	if (value == null) return value;
	return {
		'cents': value.cents,
		'note': value.note,
		'photos': value.photos,
	};
}
