import { exists } from '../../runtime.ts';
import { GetConnectionHealthResponseAccountsAnchors, GetConnectionHealthResponseAccountsAnchorsFromJSON, GetConnectionHealthResponseAccountsAnchorsToJSON } from './GetConnectionHealthResponseAccountsAnchors.ts';
import { GetConnectionHealthResponseAccountsBrowser, GetConnectionHealthResponseAccountsBrowserFromJSON, GetConnectionHealthResponseAccountsBrowserToJSON } from './GetConnectionHealthResponseAccountsBrowser.ts';
import { GetConnectionHealthResponseAccountsLiveness, GetConnectionHealthResponseAccountsLivenessFromJSON, GetConnectionHealthResponseAccountsLivenessToJSON } from './GetConnectionHealthResponseAccountsLiveness.ts';
export interface GetConnectionHealthResponseAccounts {
	platformName: string;
	accountId?: string | null;
	accountSlot?: number | null;
	label?: string | null;
	platformUsername?: string | null;
	/**
	 * The row's own status (null = never connected). The CN1 alert sweep reads it: only an `active` account
	 * alerts here, a needs_reauth one is connection_incidents'.
	 */
	accountStatus?: GetConnectionHealthResponseAccountsAccountStatusEnum;
	/** Plain-English "what is true" + "what to do". Never empty. */
	summary: string;
	action: string;
	liveness: GetConnectionHealthResponseAccountsLiveness;
	browser?: GetConnectionHealthResponseAccountsBrowser | null;
	platform: string;
	state: GetConnectionHealthResponseAccountsStateEnum;
	severity: GetConnectionHealthResponseAccountsSeverityEnum;
	audience: GetConnectionHealthResponseAccountsAudienceEnum;
	anchors?: GetConnectionHealthResponseAccountsAnchors | null;
	/**
	 * Secondary observations that do not change the verdict but change the
	 * debugging. Always safe to show; never the only thing shown.
	 */
	notes: Array<string>;
}
export enum GetConnectionHealthResponseAccountsAccountStatusEnum {
	Active = 'active',
	Archived = 'archived',
	NeedsReauth = 'needs_reauth'
}/**
*/
export enum GetConnectionHealthResponseAccountsStateEnum {
	Unknown = 'unknown',
	Unmonitored = 'unmonitored',
	Disconnected = 'disconnected',
	Healthy = 'healthy',
	Stale = 'stale',
	PartialBlank = 'partial_blank',
	BlankCredential = 'blank_credential',
	SignedOut = 'signed_out',
	AnchorDrift = 'anchor_drift',
	NoCookies = 'no_cookies'
}/**
*/
export enum GetConnectionHealthResponseAccountsSeverityEnum {
	Unknown = 'unknown',
	Info = 'info',
	Ok = 'ok',
	Error = 'error',
	Warn = 'warn'
}/**
*/
export enum GetConnectionHealthResponseAccountsAudienceEnum {
	Crossly = 'crossly',
	Seller = 'seller',
	Nobody = 'nobody'
}
export function GetConnectionHealthResponseAccountsFromJSON(json: any): GetConnectionHealthResponseAccounts {
	return GetConnectionHealthResponseAccountsFromJSONTyped(json, false);
}
export function GetConnectionHealthResponseAccountsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetConnectionHealthResponseAccounts {
	if (json == null) return json;
	return {
		'platformName': json['platformName'],
		'accountId': json['accountId'] ?? undefined,
		'accountSlot': json['accountSlot'] ?? undefined,
		'label': json['label'] ?? undefined,
		'platformUsername': json['platformUsername'] ?? undefined,
		'accountStatus': json['accountStatus'] ?? undefined,
		'summary': json['summary'],
		'action': json['action'],
		'liveness': GetConnectionHealthResponseAccountsLivenessFromJSON(json['liveness']),
		'browser': !exists(json, 'browser') ? undefined : GetConnectionHealthResponseAccountsBrowserFromJSON(json['browser']),
		'platform': json['platform'],
		'state': json['state'],
		'severity': json['severity'],
		'audience': json['audience'],
		'anchors': !exists(json, 'anchors') ? undefined : GetConnectionHealthResponseAccountsAnchorsFromJSON(json['anchors']),
		'notes': json['notes'],
	};
}
export function GetConnectionHealthResponseAccountsToJSON(value?: GetConnectionHealthResponseAccounts | null): any {
	if (value == null) return value;
	return {
		'platformName': value.platformName,
		'accountId': value.accountId,
		'accountSlot': value.accountSlot,
		'label': value.label,
		'platformUsername': value.platformUsername,
		'accountStatus': value.accountStatus,
		'summary': value.summary,
		'action': value.action,
		'liveness': GetConnectionHealthResponseAccountsLivenessToJSON(value.liveness),
		'browser': GetConnectionHealthResponseAccountsBrowserToJSON(value.browser),
		'platform': value.platform,
		'state': value.state,
		'severity': value.severity,
		'audience': value.audience,
		'anchors': GetConnectionHealthResponseAccountsAnchorsToJSON(value.anchors),
		'notes': value.notes,
	};
}
