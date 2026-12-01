export interface CreateVaultMarketOptionRfqRespondResponse {
	id: string;
	rfqId: string;
	priceCents: number;
	firmUntil: string;
}
export function CreateVaultMarketOptionRfqRespondResponseFromJSON(json: any): CreateVaultMarketOptionRfqRespondResponse {
	return CreateVaultMarketOptionRfqRespondResponseFromJSONTyped(json, false);
}
export function CreateVaultMarketOptionRfqRespondResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketOptionRfqRespondResponse {
	if (json == null) return json;
	return {
		'id': json['id'],
		'rfqId': json['rfqId'],
		'priceCents': json['priceCents'],
		'firmUntil': json['firmUntil'],
	};
}
export function CreateVaultMarketOptionRfqRespondResponseToJSON(value?: CreateVaultMarketOptionRfqRespondResponse | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'rfqId': value.rfqId,
		'priceCents': value.priceCents,
		'firmUntil': value.firmUntil,
	};
}
