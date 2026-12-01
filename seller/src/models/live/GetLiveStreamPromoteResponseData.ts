import { exists } from '../../runtime.ts';
import { GetLiveStreamPromoteResponseDataAutopilot, GetLiveStreamPromoteResponseDataAutopilotFromJSON, GetLiveStreamPromoteResponseDataAutopilotToJSON } from './GetLiveStreamPromoteResponseDataAutopilot.ts';
import { GetLiveStreamPromoteResponseDataDefaults, GetLiveStreamPromoteResponseDataDefaultsFromJSON, GetLiveStreamPromoteResponseDataDefaultsToJSON } from './GetLiveStreamPromoteResponseDataDefaults.ts';
import { GetLiveStreamPromoteResponseDataSent, GetLiveStreamPromoteResponseDataSentFromJSON, GetLiveStreamPromoteResponseDataSentToJSON } from './GetLiveStreamPromoteResponseDataSent.ts';
import { UpdateLiveStreamPromoteRequest, UpdateLiveStreamPromoteRequestFromJSON, UpdateLiveStreamPromoteRequestToJSON } from './UpdateLiveStreamPromoteRequest.ts';
export interface GetLiveStreamPromoteResponseData {
	showId: string;
	status: string;
	overrides: UpdateLiveStreamPromoteRequest;
	defaults: GetLiveStreamPromoteResponseDataDefaults;
	effective: GetLiveStreamPromoteResponseDataDefaults;
	emailReady: boolean;
	autopilot?: GetLiveStreamPromoteResponseDataAutopilot | null;
	/** When the 15-minute reminder push is due; null once that has passed. */
	reminderAt?: string | null;
	sent: Array<GetLiveStreamPromoteResponseDataSent>;
}
export function GetLiveStreamPromoteResponseDataFromJSON(json: any): GetLiveStreamPromoteResponseData {
	return GetLiveStreamPromoteResponseDataFromJSONTyped(json, false);
}
export function GetLiveStreamPromoteResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLiveStreamPromoteResponseData {
	if (json == null) return json;
	return {
		'showId': json['showId'],
		'status': json['status'],
		'overrides': UpdateLiveStreamPromoteRequestFromJSON(json['overrides']),
		'defaults': GetLiveStreamPromoteResponseDataDefaultsFromJSON(json['defaults']),
		'effective': GetLiveStreamPromoteResponseDataDefaultsFromJSON(json['effective']),
		'emailReady': json['emailReady'],
		'autopilot': !exists(json, 'autopilot') ? undefined : GetLiveStreamPromoteResponseDataAutopilotFromJSON(json['autopilot']),
		'reminderAt': json['reminderAt'] ?? undefined,
		'sent': ((json['sent'] as Array<any>).map(GetLiveStreamPromoteResponseDataSentFromJSON)),
	};
}
export function GetLiveStreamPromoteResponseDataToJSON(value?: GetLiveStreamPromoteResponseData | null): any {
	if (value == null) return value;
	return {
		'showId': value.showId,
		'status': value.status,
		'overrides': UpdateLiveStreamPromoteRequestToJSON(value.overrides),
		'defaults': GetLiveStreamPromoteResponseDataDefaultsToJSON(value.defaults),
		'effective': GetLiveStreamPromoteResponseDataDefaultsToJSON(value.effective),
		'emailReady': value.emailReady,
		'autopilot': GetLiveStreamPromoteResponseDataAutopilotToJSON(value.autopilot),
		'reminderAt': value.reminderAt,
		'sent': ((value.sent as Array<any>).map(GetLiveStreamPromoteResponseDataSentToJSON)),
	};
}
