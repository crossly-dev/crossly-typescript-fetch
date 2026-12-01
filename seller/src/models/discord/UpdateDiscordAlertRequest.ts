import { exists } from '../../runtime.ts';
import { UpdateDiscordAlertRequestMutedItem, UpdateDiscordAlertRequestMutedItemFromJSON, UpdateDiscordAlertRequestMutedItemToJSON } from './UpdateDiscordAlertRequestMutedItem.ts';
export interface UpdateDiscordAlertRequest {
	muted?: Array<UpdateDiscordAlertRequestMutedItem>;
	mode?: UpdateDiscordAlertRequestModeEnum;
	dailyHour?: number;
}
export enum UpdateDiscordAlertRequestModeEnum {
	Daily = 'daily',
	Instant = 'instant'
}
export function UpdateDiscordAlertRequestFromJSON(json: any): UpdateDiscordAlertRequest {
	return UpdateDiscordAlertRequestFromJSONTyped(json, false);
}
export function UpdateDiscordAlertRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateDiscordAlertRequest {
	if (json == null) return json;
	return {
		'muted': !exists(json, 'muted') ? undefined : ((json['muted'] as Array<any>).map(UpdateDiscordAlertRequestMutedItemFromJSON)),
		'mode': json['mode'] ?? undefined,
		'dailyHour': json['dailyHour'] ?? undefined,
	};
}
export function UpdateDiscordAlertRequestToJSON(value?: UpdateDiscordAlertRequest | null): any {
	if (value == null) return value;
	return {
		'muted': value.muted === undefined ? undefined : ((value.muted as Array<any>).map(UpdateDiscordAlertRequestMutedItemToJSON)),
		'mode': value.mode,
		'dailyHour': value.dailyHour,
	};
}
