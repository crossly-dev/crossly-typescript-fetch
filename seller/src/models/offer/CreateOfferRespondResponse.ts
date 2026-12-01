export interface CreateOfferRespondResponse {
	floorCents?: number | null;
	floorSource?: CreateOfferRespondResponseFloorSourceEnum;
	ok: boolean;
	status: string;
}
export enum CreateOfferRespondResponseFloorSourceEnum {
	Listing = 'listing',
	Item = 'item',
	BreakEven = 'break_even'
}
export function CreateOfferRespondResponseFromJSON(json: any): CreateOfferRespondResponse {
	return CreateOfferRespondResponseFromJSONTyped(json, false);
}
export function CreateOfferRespondResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOfferRespondResponse {
	if (json == null) return json;
	return {
		'floorCents': json['floorCents'] ?? undefined,
		'floorSource': json['floorSource'] ?? undefined,
		'ok': json['ok'],
		'status': json['status'],
	};
}
export function CreateOfferRespondResponseToJSON(value?: CreateOfferRespondResponse | null): any {
	if (value == null) return value;
	return {
		'floorCents': value.floorCents,
		'floorSource': value.floorSource,
		'ok': value.ok,
		'status': value.status,
	};
}
