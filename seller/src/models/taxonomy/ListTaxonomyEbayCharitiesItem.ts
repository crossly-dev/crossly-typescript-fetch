export interface ListTaxonomyEbayCharitiesItem {
	/** What the listing's `charityId` takes. */
	charityOrgId: string;
	name: string;
	missionStatement?: string | null;
	logoUrl?: string | null;
	website?: string | null;
	/** "Nashville, TN" — whatever of city / state / country eBay returns. */
	location?: string | null;
	registrationId?: string | null;
}
export function ListTaxonomyEbayCharitiesItemFromJSON(json: any): ListTaxonomyEbayCharitiesItem {
	return ListTaxonomyEbayCharitiesItemFromJSONTyped(json, false);
}
export function ListTaxonomyEbayCharitiesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListTaxonomyEbayCharitiesItem {
	if (json == null) return json;
	return {
		'charityOrgId': json['charityOrgId'],
		'name': json['name'],
		'missionStatement': json['missionStatement'] ?? undefined,
		'logoUrl': json['logoUrl'] ?? undefined,
		'website': json['website'] ?? undefined,
		'location': json['location'] ?? undefined,
		'registrationId': json['registrationId'] ?? undefined,
	};
}
export function ListTaxonomyEbayCharitiesItemToJSON(value?: ListTaxonomyEbayCharitiesItem | null): any {
	if (value == null) return value;
	return {
		'charityOrgId': value.charityOrgId,
		'name': value.name,
		'missionStatement': value.missionStatement,
		'logoUrl': value.logoUrl,
		'website': value.website,
		'location': value.location,
		'registrationId': value.registrationId,
	};
}
