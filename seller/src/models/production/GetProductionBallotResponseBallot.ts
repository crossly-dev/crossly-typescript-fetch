export interface GetProductionBallotResponseBallot {
	candidateId: string;
	name: string;
	imageUrl?: string | null;
	status: string;
	votes: number;
	/** Whether the viewer backs it (false when signed out). */
	mine: boolean;
}
export function GetProductionBallotResponseBallotFromJSON(json: any): GetProductionBallotResponseBallot {
	return GetProductionBallotResponseBallotFromJSONTyped(json, false);
}
export function GetProductionBallotResponseBallotFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetProductionBallotResponseBallot {
	if (json == null) return json;
	return {
		'candidateId': json['candidateId'],
		'name': json['name'],
		'imageUrl': json['imageUrl'] ?? undefined,
		'status': json['status'],
		'votes': json['votes'],
		'mine': json['mine'],
	};
}
export function GetProductionBallotResponseBallotToJSON(value?: GetProductionBallotResponseBallot | null): any {
	if (value == null) return value;
	return {
		'candidateId': value.candidateId,
		'name': value.name,
		'imageUrl': value.imageUrl,
		'status': value.status,
		'votes': value.votes,
		'mine': value.mine,
	};
}
