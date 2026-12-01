import { GetWorldStaffReputationResponseDataScore, GetWorldStaffReputationResponseDataScoreFromJSON, GetWorldStaffReputationResponseDataScoreToJSON } from './GetWorldStaffReputationResponseDataScore.ts';
export interface ListWorldStaffApplicantsItemApplicant {
	userId: string;
	name: string;
	workerScore: GetWorldStaffReputationResponseDataScore;
	badges: Array<string>;
	shiftsWorked: number;
	noShows: number;
}
export function ListWorldStaffApplicantsItemApplicantFromJSON(json: any): ListWorldStaffApplicantsItemApplicant {
	return ListWorldStaffApplicantsItemApplicantFromJSONTyped(json, false);
}
export function ListWorldStaffApplicantsItemApplicantFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListWorldStaffApplicantsItemApplicant {
	if (json == null) return json;
	return {
		'userId': json['userId'],
		'name': json['name'],
		'workerScore': GetWorldStaffReputationResponseDataScoreFromJSON(json['workerScore']),
		'badges': json['badges'],
		'shiftsWorked': json['shiftsWorked'],
		'noShows': json['noShows'],
	};
}
export function ListWorldStaffApplicantsItemApplicantToJSON(value?: ListWorldStaffApplicantsItemApplicant | null): any {
	if (value == null) return value;
	return {
		'userId': value.userId,
		'name': value.name,
		'workerScore': GetWorldStaffReputationResponseDataScoreToJSON(value.workerScore),
		'badges': value.badges,
		'shiftsWorked': value.shiftsWorked,
		'noShows': value.noShows,
	};
}
