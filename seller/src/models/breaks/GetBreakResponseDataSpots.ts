export interface GetBreakResponseDataSpots {
	buyer?: string | null;
	orderId?: string | null;
	id: string;
	position: number;
	label: string;
	taken: boolean;
	mine: boolean;
	heldByMe: boolean;
	heldByOther: boolean;
	heldUntil?: string | null;
	hits?: string | null;
}
export function GetBreakResponseDataSpotsFromJSON(json: any): GetBreakResponseDataSpots {
	return GetBreakResponseDataSpotsFromJSONTyped(json, false);
}
export function GetBreakResponseDataSpotsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBreakResponseDataSpots {
	if (json == null) return json;
	return {
		'buyer': json['buyer'] ?? undefined,
		'orderId': json['orderId'] ?? undefined,
		'id': json['id'],
		'position': json['position'],
		'label': json['label'],
		'taken': json['taken'],
		'mine': json['mine'],
		'heldByMe': json['heldByMe'],
		'heldByOther': json['heldByOther'],
		'heldUntil': json['heldUntil'] ?? undefined,
		'hits': json['hits'] ?? undefined,
	};
}
export function GetBreakResponseDataSpotsToJSON(value?: GetBreakResponseDataSpots | null): any {
	if (value == null) return value;
	return {
		'buyer': value.buyer,
		'orderId': value.orderId,
		'id': value.id,
		'position': value.position,
		'label': value.label,
		'taken': value.taken,
		'mine': value.mine,
		'heldByMe': value.heldByMe,
		'heldByOther': value.heldByOther,
		'heldUntil': value.heldUntil,
		'hits': value.hits,
	};
}
