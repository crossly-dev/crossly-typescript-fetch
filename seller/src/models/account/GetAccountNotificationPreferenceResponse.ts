import { exists } from '../../runtime.ts';
import { GetAccountNotificationPreferenceResponseChannelsItem, GetAccountNotificationPreferenceResponseChannelsItemFromJSON, GetAccountNotificationPreferenceResponseChannelsItemToJSON } from './GetAccountNotificationPreferenceResponseChannelsItem.ts';
import { GetAccountNotificationPreferenceResponseGroups, GetAccountNotificationPreferenceResponseGroupsFromJSON, GetAccountNotificationPreferenceResponseGroupsToJSON } from './GetAccountNotificationPreferenceResponseGroups.ts';
import { GetAccountNotificationPreferenceResponseSchedule, GetAccountNotificationPreferenceResponseScheduleFromJSON, GetAccountNotificationPreferenceResponseScheduleToJSON } from './GetAccountNotificationPreferenceResponseSchedule.ts';
export interface GetAccountNotificationPreferenceResponse {
	channels: Array<GetAccountNotificationPreferenceResponseChannelsItem>;
	groups: Array<GetAccountNotificationPreferenceResponseGroups>;
	schedule?: GetAccountNotificationPreferenceResponseSchedule | null;
}
export function GetAccountNotificationPreferenceResponseFromJSON(json: any): GetAccountNotificationPreferenceResponse {
	return GetAccountNotificationPreferenceResponseFromJSONTyped(json, false);
}
export function GetAccountNotificationPreferenceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAccountNotificationPreferenceResponse {
	if (json == null) return json;
	return {
		'channels': ((json['channels'] as Array<any>).map(GetAccountNotificationPreferenceResponseChannelsItemFromJSON)),
		'groups': ((json['groups'] as Array<any>).map(GetAccountNotificationPreferenceResponseGroupsFromJSON)),
		'schedule': !exists(json, 'schedule') ? undefined : GetAccountNotificationPreferenceResponseScheduleFromJSON(json['schedule']),
	};
}
export function GetAccountNotificationPreferenceResponseToJSON(value?: GetAccountNotificationPreferenceResponse | null): any {
	if (value == null) return value;
	return {
		'channels': ((value.channels as Array<any>).map(GetAccountNotificationPreferenceResponseChannelsItemToJSON)),
		'groups': ((value.groups as Array<any>).map(GetAccountNotificationPreferenceResponseGroupsToJSON)),
		'schedule': GetAccountNotificationPreferenceResponseScheduleToJSON(value.schedule),
	};
}
