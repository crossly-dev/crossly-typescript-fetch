export interface CreateWeb3PhygitalResponsePhygitalRedemption {
	id: string;
	status: string;
	carrier?: string | null;
	trackingNumber?: string | null;
	createdAt: string;
	shippedAt?: string | null;
}
export function CreateWeb3PhygitalResponsePhygitalRedemptionFromJSON(json: any): CreateWeb3PhygitalResponsePhygitalRedemption {
	return CreateWeb3PhygitalResponsePhygitalRedemptionFromJSONTyped(json, false);
}
export function CreateWeb3PhygitalResponsePhygitalRedemptionFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWeb3PhygitalResponsePhygitalRedemption {
	if (json == null) return json;
	return {
		'id': json['id'],
		'status': json['status'],
		'carrier': json['carrier'] ?? undefined,
		'trackingNumber': json['trackingNumber'] ?? undefined,
		'createdAt': json['createdAt'],
		'shippedAt': json['shippedAt'] ?? undefined,
	};
}
export function CreateWeb3PhygitalResponsePhygitalRedemptionToJSON(value?: CreateWeb3PhygitalResponsePhygitalRedemption | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'status': value.status,
		'carrier': value.carrier,
		'trackingNumber': value.trackingNumber,
		'createdAt': value.createdAt,
		'shippedAt': value.shippedAt,
	};
}
