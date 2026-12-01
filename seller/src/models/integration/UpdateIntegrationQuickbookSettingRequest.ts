import { exists } from '../../runtime.ts';
import { UpdateIntegrationQuickbookSettingRequestAccounts, UpdateIntegrationQuickbookSettingRequestAccountsFromJSON, UpdateIntegrationQuickbookSettingRequestAccountsToJSON } from './UpdateIntegrationQuickbookSettingRequestAccounts.ts';
export interface UpdateIntegrationQuickbookSettingRequest {
	mode?: UpdateIntegrationQuickbookSettingRequestModeEnum;
	startDate?: string;
	timezone?: string;
	clearing?: UpdateIntegrationQuickbookSettingRequestClearingEnum;
	postCogs?: boolean;
	accounts?: UpdateIntegrationQuickbookSettingRequestAccounts;
	taxCodeId?: string | null;
}
export enum UpdateIntegrationQuickbookSettingRequestModeEnum {
	Summary = 'summary',
	PerOrder = 'per_order'
}/**
*/
export enum UpdateIntegrationQuickbookSettingRequestClearingEnum {
	Single = 'single',
	PerMarketplace = 'per_marketplace'
}
export function UpdateIntegrationQuickbookSettingRequestFromJSON(json: any): UpdateIntegrationQuickbookSettingRequest {
	return UpdateIntegrationQuickbookSettingRequestFromJSONTyped(json, false);
}
export function UpdateIntegrationQuickbookSettingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateIntegrationQuickbookSettingRequest {
	if (json == null) return json;
	return {
		'mode': json['mode'] ?? undefined,
		'startDate': json['startDate'] ?? undefined,
		'timezone': json['timezone'] ?? undefined,
		'clearing': json['clearing'] ?? undefined,
		'postCogs': json['postCogs'] ?? undefined,
		'accounts': !exists(json, 'accounts') ? undefined : UpdateIntegrationQuickbookSettingRequestAccountsFromJSON(json['accounts']),
		'taxCodeId': json['taxCodeId'] ?? undefined,
	};
}
export function UpdateIntegrationQuickbookSettingRequestToJSON(value?: UpdateIntegrationQuickbookSettingRequest | null): any {
	if (value == null) return value;
	return {
		'mode': value.mode,
		'startDate': value.startDate,
		'timezone': value.timezone,
		'clearing': value.clearing,
		'postCogs': value.postCogs,
		'accounts': UpdateIntegrationQuickbookSettingRequestAccountsToJSON(value.accounts),
		'taxCodeId': value.taxCodeId,
	};
}
