import { exists } from '../../runtime.ts';
import { GetWorldParentalMeResponseDataControls, GetWorldParentalMeResponseDataControlsFromJSON, GetWorldParentalMeResponseDataControlsToJSON } from './GetWorldParentalMeResponseDataControls.ts';
export interface GetWorldParentalMeResponseData {
	/** 'none' | 'pending' | 'active' */
	state: GetWorldParentalMeResponseDataStateEnum;
	parentName?: string | null;
	pendingExpiresAt?: string | null;
	controls?: GetWorldParentalMeResponseDataControls | null;
	/** Controls stop at 18 (by birth month). */
	applies: boolean;
}
export enum GetWorldParentalMeResponseDataStateEnum {
	Active = 'active',
	Pending = 'pending',
	None = 'none'
}
export function GetWorldParentalMeResponseDataFromJSON(json: any): GetWorldParentalMeResponseData {
	return GetWorldParentalMeResponseDataFromJSONTyped(json, false);
}
export function GetWorldParentalMeResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldParentalMeResponseData {
	if (json == null) return json;
	return {
		'state': json['state'],
		'parentName': json['parentName'] ?? undefined,
		'pendingExpiresAt': json['pendingExpiresAt'] ?? undefined,
		'controls': !exists(json, 'controls') ? undefined : GetWorldParentalMeResponseDataControlsFromJSON(json['controls']),
		'applies': json['applies'],
	};
}
export function GetWorldParentalMeResponseDataToJSON(value?: GetWorldParentalMeResponseData | null): any {
	if (value == null) return value;
	return {
		'state': value.state,
		'parentName': value.parentName,
		'pendingExpiresAt': value.pendingExpiresAt,
		'controls': GetWorldParentalMeResponseDataControlsToJSON(value.controls),
		'applies': value.applies,
	};
}
