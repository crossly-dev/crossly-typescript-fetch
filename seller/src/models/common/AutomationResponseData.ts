import { exists } from '../../runtime.ts';
import { AutomationResponseDataLimits, AutomationResponseDataLimitsFromJSON, AutomationResponseDataLimitsToJSON } from './AutomationResponseDataLimits.ts';
import { AutomationResponseDataQuietHours, AutomationResponseDataQuietHoursFromJSON, AutomationResponseDataQuietHoursToJSON } from './AutomationResponseDataQuietHours.ts';
export interface AutomationResponseData {
	/** null when the seller has no store yet (the defaults are shown; the first save creates the store). */
	storeId?: string | null;
	/** The pause is in force right now (paused, and its date, if any, still ahead). */
	pausedNow: boolean;
	/** The zone days and quiet hours are counted in. */
	timezone: string;
	/** Every daily limit in force, recommended values alongside. */
	limits: Array<AutomationResponseDataLimits>;
	paused: boolean;
	/** ISO time the pause lifts by itself; null = until resumed. */
	pausedUntil?: string | null;
	quietHours?: AutomationResponseDataQuietHours | null;
	platformCaps: { [key: string]: any; };
	maxSingleDropBps?: number | null;
	maxDropPer30dBps?: number | null;
	protectedTags: Array<string>;
	minMarginBps?: number | null;
	updatedAt?: string | null;
}
export function AutomationResponseDataFromJSON(json: any): AutomationResponseData {
	return AutomationResponseDataFromJSONTyped(json, false);
}
export function AutomationResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): AutomationResponseData {
	if (json == null) return json;
	return {
		'storeId': json['storeId'] ?? undefined,
		'pausedNow': json['pausedNow'],
		'timezone': json['timezone'],
		'limits': ((json['limits'] as Array<any>).map(AutomationResponseDataLimitsFromJSON)),
		'paused': json['paused'],
		'pausedUntil': json['pausedUntil'] ?? undefined,
		'quietHours': !exists(json, 'quietHours') ? undefined : AutomationResponseDataQuietHoursFromJSON(json['quietHours']),
		'platformCaps': json['platformCaps'],
		'maxSingleDropBps': json['maxSingleDropBps'] ?? undefined,
		'maxDropPer30dBps': json['maxDropPer30dBps'] ?? undefined,
		'protectedTags': json['protectedTags'],
		'minMarginBps': json['minMarginBps'] ?? undefined,
		'updatedAt': json['updatedAt'] ?? undefined,
	};
}
export function AutomationResponseDataToJSON(value?: AutomationResponseData | null): any {
	if (value == null) return value;
	return {
		'storeId': value.storeId,
		'pausedNow': value.pausedNow,
		'timezone': value.timezone,
		'limits': ((value.limits as Array<any>).map(AutomationResponseDataLimitsToJSON)),
		'paused': value.paused,
		'pausedUntil': value.pausedUntil,
		'quietHours': AutomationResponseDataQuietHoursToJSON(value.quietHours),
		'platformCaps': value.platformCaps,
		'maxSingleDropBps': value.maxSingleDropBps,
		'maxDropPer30dBps': value.maxDropPer30dBps,
		'protectedTags': value.protectedTags,
		'minMarginBps': value.minMarginBps,
		'updatedAt': value.updatedAt,
	};
}
