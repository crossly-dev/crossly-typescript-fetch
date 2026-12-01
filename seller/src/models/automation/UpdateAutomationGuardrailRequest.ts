import { exists } from '../../runtime.ts';
import { AutomationResponseDataQuietHours, AutomationResponseDataQuietHoursFromJSON, AutomationResponseDataQuietHoursToJSON } from '../common/AutomationResponseDataQuietHours.ts';
export interface UpdateAutomationGuardrailRequest {
	paused?: boolean;
	pausedUntil?: string | null;
	quietHours?: AutomationResponseDataQuietHours | null;
	platformCaps?: { [key: string]: any; };
	maxSingleDropBps?: number | null;
	maxDropPer30dBps?: number | null;
	protectedTags?: Array<string>;
	minMarginBps?: number | null;
}
export function UpdateAutomationGuardrailRequestFromJSON(json: any): UpdateAutomationGuardrailRequest {
	return UpdateAutomationGuardrailRequestFromJSONTyped(json, false);
}
export function UpdateAutomationGuardrailRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateAutomationGuardrailRequest {
	if (json == null) return json;
	return {
		'paused': json['paused'] ?? undefined,
		'pausedUntil': json['pausedUntil'] ?? undefined,
		'quietHours': !exists(json, 'quietHours') ? undefined : AutomationResponseDataQuietHoursFromJSON(json['quietHours']),
		'platformCaps': json['platformCaps'] ?? undefined,
		'maxSingleDropBps': json['maxSingleDropBps'] ?? undefined,
		'maxDropPer30dBps': json['maxDropPer30dBps'] ?? undefined,
		'protectedTags': json['protectedTags'] ?? undefined,
		'minMarginBps': json['minMarginBps'] ?? undefined,
	};
}
export function UpdateAutomationGuardrailRequestToJSON(value?: UpdateAutomationGuardrailRequest | null): any {
	if (value == null) return value;
	return {
		'paused': value.paused,
		'pausedUntil': value.pausedUntil,
		'quietHours': AutomationResponseDataQuietHoursToJSON(value.quietHours),
		'platformCaps': value.platformCaps,
		'maxSingleDropBps': value.maxSingleDropBps,
		'maxDropPer30dBps': value.maxDropPer30dBps,
		'protectedTags': value.protectedTags,
		'minMarginBps': value.minMarginBps,
	};
}
