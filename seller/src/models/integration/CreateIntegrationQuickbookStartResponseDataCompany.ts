export interface CreateIntegrationQuickbookStartResponseDataCompany {
	realmId: string;
	name?: string | null;
	/** ISO country of the company ("US", "CA", "GB", "AU"). */
	country?: string | null;
	homeCurrency?: string | null;
	multiCurrency: boolean;
}
export function CreateIntegrationQuickbookStartResponseDataCompanyFromJSON(json: any): CreateIntegrationQuickbookStartResponseDataCompany {
	return CreateIntegrationQuickbookStartResponseDataCompanyFromJSONTyped(json, false);
}
export function CreateIntegrationQuickbookStartResponseDataCompanyFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateIntegrationQuickbookStartResponseDataCompany {
	if (json == null) return json;
	return {
		'realmId': json['realmId'],
		'name': json['name'] ?? undefined,
		'country': json['country'] ?? undefined,
		'homeCurrency': json['homeCurrency'] ?? undefined,
		'multiCurrency': json['multiCurrency'],
	};
}
export function CreateIntegrationQuickbookStartResponseDataCompanyToJSON(value?: CreateIntegrationQuickbookStartResponseDataCompany | null): any {
	if (value == null) return value;
	return {
		'realmId': value.realmId,
		'name': value.name,
		'country': value.country,
		'homeCurrency': value.homeCurrency,
		'multiCurrency': value.multiCurrency,
	};
}
