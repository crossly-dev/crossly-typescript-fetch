import { GetProductionBallotResponseBallot, GetProductionBallotResponseBallotFromJSON, GetProductionBallotResponseBallotToJSON } from './GetProductionBallotResponseBallot.ts';
export interface GetProductionBallotResponse {
	ballot: Array<GetProductionBallotResponseBallot>;
	canVote: boolean;
}
export function GetProductionBallotResponseFromJSON(json: any): GetProductionBallotResponse {
	return GetProductionBallotResponseFromJSONTyped(json, false);
}
export function GetProductionBallotResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductionBallotResponse {
	if (json == null) return json;
	return {
		'ballot': ((json['ballot'] as Array<any>).map(GetProductionBallotResponseBallotFromJSON)),
		'canVote': json['canVote'],
	};
}
export function GetProductionBallotResponseToJSON(value?: GetProductionBallotResponse | null): any {
	if (value == null) return value;
	return {
		'ballot': ((value.ballot as Array<any>).map(GetProductionBallotResponseBallotToJSON)),
		'canVote': value.canVote,
	};
}
