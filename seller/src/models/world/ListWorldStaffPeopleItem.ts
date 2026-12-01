import { GetWorldStaffReputationResponseDataScore, GetWorldStaffReputationResponseDataScoreFromJSON, GetWorldStaffReputationResponseDataScoreToJSON } from './GetWorldStaffReputationResponseDataScore.ts';
export interface ListWorldStaffPeopleItem {
	userId: string;
	name: string;
	via: ListWorldStaffPeopleItemViaEnum;
	teamRole?: string | null;
	workerScore: GetWorldStaffReputationResponseDataScore;
	upcomingShifts: number;
}
export enum ListWorldStaffPeopleItemViaEnum {
	Team = 'team',
	Job = 'job'
}
export function ListWorldStaffPeopleItemFromJSON(json: any): ListWorldStaffPeopleItem {
	return ListWorldStaffPeopleItemFromJSONTyped(json, false);
}
export function ListWorldStaffPeopleItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldStaffPeopleItem {
	if (json == null) return json;
	return {
		'userId': json['userId'],
		'name': json['name'],
		'via': json['via'],
		'teamRole': json['teamRole'] ?? undefined,
		'workerScore': GetWorldStaffReputationResponseDataScoreFromJSON(json['workerScore']),
		'upcomingShifts': json['upcomingShifts'],
	};
}
export function ListWorldStaffPeopleItemToJSON(value?: ListWorldStaffPeopleItem | null): any {
	if (value == null) return value;
	return {
		'userId': value.userId,
		'name': value.name,
		'via': value.via,
		'teamRole': value.teamRole,
		'workerScore': GetWorldStaffReputationResponseDataScoreToJSON(value.workerScore),
		'upcomingShifts': value.upcomingShifts,
	};
}
