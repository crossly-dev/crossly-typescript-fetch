export interface PenaltyRepStrikesToBlock {
	penaltyRep: number;
	strikesToBlock: number;
}
export function PenaltyRepStrikesToBlockFromJSON(json: any): PenaltyRepStrikesToBlock {
	return PenaltyRepStrikesToBlockFromJSONTyped(json, false);
}
export function PenaltyRepStrikesToBlockFromJSONTyped(json: any, ignoreDiscriminator: boolean): PenaltyRepStrikesToBlock {
	if (json == null) return json;
	return {
		'penaltyRep': json['penaltyRep'],
		'strikesToBlock': json['strikesToBlock'],
	};
}
export function PenaltyRepStrikesToBlockToJSON(value?: PenaltyRepStrikesToBlock | null): any {
	if (value == null) return value;
	return {
		'penaltyRep': value.penaltyRep,
		'strikesToBlock': value.strikesToBlock,
	};
}
