import { GetIntegrationQuickbookResponseDataSettingsAccounts, GetIntegrationQuickbookResponseDataSettingsAccountsFromJSON, GetIntegrationQuickbookResponseDataSettingsAccountsToJSON } from './GetIntegrationQuickbookResponseDataSettingsAccounts.ts';
export interface GetIntegrationQuickbookResponseDataSettings {
	mode: GetIntegrationQuickbookResponseDataSettingsModeEnum;
	/** YYYY-MM-DD in `timezone`: sales detected before it are never posted. */
	startDate: string;
	/** IANA zone the daily summaries are cut in. */
	timezone: string;
	clearing: GetIntegrationQuickbookResponseDataSettingsClearingEnum;
	/** Post a COGS journal entry from the item cost Crossly recorded at sale time. */
	postCogs: boolean;
	accounts: GetIntegrationQuickbookResponseDataSettingsAccounts;
	/** Companies outside the US: the tax code every line carries (an exempt / out-of-scope code). Null in the US. */
	taxCodeId?: string | null;
}
export enum GetIntegrationQuickbookResponseDataSettingsModeEnum {
	Summary = 'summary',
	PerOrder = 'per_order'
}/**
*/
export enum GetIntegrationQuickbookResponseDataSettingsClearingEnum {
	Single = 'single',
	PerMarketplace = 'per_marketplace'
}
export function GetIntegrationQuickbookResponseDataSettingsFromJSON(json: any): GetIntegrationQuickbookResponseDataSettings {
	return GetIntegrationQuickbookResponseDataSettingsFromJSONTyped(json, false);
}
export function GetIntegrationQuickbookResponseDataSettingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetIntegrationQuickbookResponseDataSettings {
	if (json == null) return json;
	return {
		'mode': json['mode'],
		'startDate': json['startDate'],
		'timezone': json['timezone'],
		'clearing': json['clearing'],
		'postCogs': json['postCogs'],
		'accounts': GetIntegrationQuickbookResponseDataSettingsAccountsFromJSON(json['accounts']),
		'taxCodeId': json['taxCodeId'] ?? undefined,
	};
}
export function GetIntegrationQuickbookResponseDataSettingsToJSON(value?: GetIntegrationQuickbookResponseDataSettings | null): any {
	if (value == null) return value;
	return {
		'mode': value.mode,
		'startDate': value.startDate,
		'timezone': value.timezone,
		'clearing': value.clearing,
		'postCogs': value.postCogs,
		'accounts': GetIntegrationQuickbookResponseDataSettingsAccountsToJSON(value.accounts),
		'taxCodeId': value.taxCodeId,
	};
}
