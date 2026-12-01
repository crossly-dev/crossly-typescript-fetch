import { exists } from '../../runtime.ts';
import { ListAutomationSharingSchedulesItemConfigFilters, ListAutomationSharingSchedulesItemConfigFiltersFromJSON, ListAutomationSharingSchedulesItemConfigFiltersToJSON } from './ListAutomationSharingSchedulesItemConfigFilters.ts';
import { StartEnd, StartEndFromJSON, StartEndToJSON } from '../common/StartEnd.ts';
export interface CreateAutomationSharingScheduleRequest {
	platform: string;
	action?: CreateAutomationSharingScheduleRequestActionEnum;
	source?: CreateAutomationSharingScheduleRequestSourceEnum;
	partyIds?: Array<string>;
	order?: CreateAutomationSharingScheduleRequestOrderEnum;
	pace?: CreateAutomationSharingScheduleRequestPaceEnum;
	perRunCap?: number;
	dailyCap?: number | null;
	window?: StartEnd;
	days?: Array<number>;
	roundsPerDay?: number;
	timezone?: string;
	filters?: ListAutomationSharingSchedulesItemConfigFilters;
	followBack?: boolean;
	returnShare?: boolean;
	name?: string;
	enabled?: boolean;
}
export enum CreateAutomationSharingScheduleRequestActionEnum {
	Share = 'share',
	Bump = 'bump'
}/**
*/
export enum CreateAutomationSharingScheduleRequestSourceEnum {
	Party = 'party',
	Closet = 'closet'
}/**
*/
export enum CreateAutomationSharingScheduleRequestOrderEnum {
	TopDown = 'top_down',
	BottomUp = 'bottom_up',
	Random = 'random',
	PriceLowHigh = 'price_low_high',
	PriceHighLow = 'price_high_low'
}/**
*/
export enum CreateAutomationSharingScheduleRequestPaceEnum {
	Gentle = 'gentle',
	Steady = 'steady',
	Brisk = 'brisk',
	Fast = 'fast'
}
export function CreateAutomationSharingScheduleRequestFromJSON(json: any): CreateAutomationSharingScheduleRequest {
	return CreateAutomationSharingScheduleRequestFromJSONTyped(json, false);
}
export function CreateAutomationSharingScheduleRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAutomationSharingScheduleRequest {
	if (json == null) return json;
	return {
		'platform': json['platform'],
		'action': json['action'] ?? undefined,
		'source': json['source'] ?? undefined,
		'partyIds': json['partyIds'] ?? undefined,
		'order': json['order'] ?? undefined,
		'pace': json['pace'] ?? undefined,
		'perRunCap': json['perRunCap'] ?? undefined,
		'dailyCap': json['dailyCap'] ?? undefined,
		'window': !exists(json, 'window') ? undefined : StartEndFromJSON(json['window']),
		'days': json['days'] ?? undefined,
		'roundsPerDay': json['roundsPerDay'] ?? undefined,
		'timezone': json['timezone'] ?? undefined,
		'filters': !exists(json, 'filters') ? undefined : ListAutomationSharingSchedulesItemConfigFiltersFromJSON(json['filters']),
		'followBack': json['followBack'] ?? undefined,
		'returnShare': json['returnShare'] ?? undefined,
		'name': json['name'] ?? undefined,
		'enabled': json['enabled'] ?? undefined,
	};
}
export function CreateAutomationSharingScheduleRequestToJSON(value?: CreateAutomationSharingScheduleRequest | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
		'action': value.action,
		'source': value.source,
		'partyIds': value.partyIds,
		'order': value.order,
		'pace': value.pace,
		'perRunCap': value.perRunCap,
		'dailyCap': value.dailyCap,
		'window': StartEndToJSON(value.window),
		'days': value.days,
		'roundsPerDay': value.roundsPerDay,
		'timezone': value.timezone,
		'filters': ListAutomationSharingSchedulesItemConfigFiltersToJSON(value.filters),
		'followBack': value.followBack,
		'returnShare': value.returnShare,
		'name': value.name,
		'enabled': value.enabled,
	};
}
