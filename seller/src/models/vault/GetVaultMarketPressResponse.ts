import { GetVaultMarketPressResponseEmbed, GetVaultMarketPressResponseEmbedFromJSON, GetVaultMarketPressResponseEmbedToJSON } from './GetVaultMarketPressResponseEmbed.ts';
import { GetVaultMarketPressResponseIndexes, GetVaultMarketPressResponseIndexesFromJSON, GetVaultMarketPressResponseIndexesToJSON } from './GetVaultMarketPressResponseIndexes.ts';
export interface GetVaultMarketPressResponse {
	indexes: Array<GetVaultMarketPressResponseIndexes>;
	methodology: string;
	marksMethodology: string;
	report: string;
	embed: GetVaultMarketPressResponseEmbed;
	contact: string;
	rules: Array<string>;
}
export function GetVaultMarketPressResponseFromJSON(json: any): GetVaultMarketPressResponse {
	return GetVaultMarketPressResponseFromJSONTyped(json, false);
}
export function GetVaultMarketPressResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPressResponse {
	if (json == null) return json;
	return {
		'indexes': ((json['indexes'] as Array<any>).map(GetVaultMarketPressResponseIndexesFromJSON)),
		'methodology': json['methodology'],
		'marksMethodology': json['marksMethodology'],
		'report': json['report'],
		'embed': GetVaultMarketPressResponseEmbedFromJSON(json['embed']),
		'contact': json['contact'],
		'rules': json['rules'],
	};
}
export function GetVaultMarketPressResponseToJSON(value?: GetVaultMarketPressResponse | null): any {
	if (value == null) return value;
	return {
		'indexes': ((value.indexes as Array<any>).map(GetVaultMarketPressResponseIndexesToJSON)),
		'methodology': value.methodology,
		'marksMethodology': value.marksMethodology,
		'report': value.report,
		'embed': GetVaultMarketPressResponseEmbedToJSON(value.embed),
		'contact': value.contact,
		'rules': value.rules,
	};
}
