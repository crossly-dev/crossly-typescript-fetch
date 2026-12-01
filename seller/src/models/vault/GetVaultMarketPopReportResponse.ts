import { exists } from '../../runtime.ts';
import { GetVaultMarketPopReportResponseFocus, GetVaultMarketPopReportResponseFocusFromJSON, GetVaultMarketPopReportResponseFocusToJSON } from './GetVaultMarketPopReportResponseFocus.ts';
import { GetVaultMarketPopReportResponseGraders, GetVaultMarketPopReportResponseGradersFromJSON, GetVaultMarketPopReportResponseGradersToJSON } from './GetVaultMarketPopReportResponseGraders.ts';
import { GetVaultMarketPopReportResponseProvider, GetVaultMarketPopReportResponseProviderFromJSON, GetVaultMarketPopReportResponseProviderToJSON } from './GetVaultMarketPopReportResponseProvider.ts';
export interface GetVaultMarketPopReportResponse {
	bookKey: string;
	variantId: string;
	/** The page's grade, or null on a raw (ungraded) market. */
	gradeKey?: string | null;
	focus?: GetVaultMarketPopReportResponseFocus | null;
	graders: Array<GetVaultMarketPopReportResponseGraders>;
	provider: GetVaultMarketPopReportResponseProvider;
	status: GetVaultMarketPopReportResponseStatusEnum;
	/** What is missing, in plain words; null when status is ok. */
	explain?: string | null;
}
export enum GetVaultMarketPopReportResponseStatusEnum {
	Ok = 'ok',
	NotSynced = 'not_synced',
	NoReport = 'no_report',
	NoSource = 'no_source'
}
export function GetVaultMarketPopReportResponseFromJSON(json: any): GetVaultMarketPopReportResponse {
	return GetVaultMarketPopReportResponseFromJSONTyped(json, false);
}
export function GetVaultMarketPopReportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPopReportResponse {
	if (json == null) return json;
	return {
		'bookKey': json['bookKey'],
		'variantId': json['variantId'],
		'gradeKey': json['gradeKey'] ?? undefined,
		'focus': !exists(json, 'focus') ? undefined : GetVaultMarketPopReportResponseFocusFromJSON(json['focus']),
		'graders': ((json['graders'] as Array<any>).map(GetVaultMarketPopReportResponseGradersFromJSON)),
		'provider': GetVaultMarketPopReportResponseProviderFromJSON(json['provider']),
		'status': json['status'],
		'explain': json['explain'] ?? undefined,
	};
}
export function GetVaultMarketPopReportResponseToJSON(value?: GetVaultMarketPopReportResponse | null): any {
	if (value == null) return value;
	return {
		'bookKey': value.bookKey,
		'variantId': value.variantId,
		'gradeKey': value.gradeKey,
		'focus': GetVaultMarketPopReportResponseFocusToJSON(value.focus),
		'graders': ((value.graders as Array<any>).map(GetVaultMarketPopReportResponseGradersToJSON)),
		'provider': GetVaultMarketPopReportResponseProviderToJSON(value.provider),
		'status': value.status,
		'explain': value.explain,
	};
}
